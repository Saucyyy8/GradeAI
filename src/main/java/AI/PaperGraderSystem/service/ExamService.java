package AI.PaperGraderSystem.service;

import AI.PaperGraderSystem.model.Answer;
import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.Question;
import AI.PaperGraderSystem.model.Submission;
import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.repository.AnswerRepository;
import AI.PaperGraderSystem.repository.ExamRepository;
import AI.PaperGraderSystem.repository.QuestionRepository;
import AI.PaperGraderSystem.repository.SubmissionRepository;
import AI.PaperGraderSystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class ExamService {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private AnswerRepository answerRepository;

    @Autowired
    private FireworksVisionService fireworksVisionService;

    @Autowired
    private GradingService gradingService;

    public List<Exam> getExamsForTeacher(String username) {
        User teacher = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        return examRepository.findByTeacher(teacher);
    }

    public Exam createExam(String name, String username, String targetSection, Integer targetYear) {
        User teacher = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        Exam exam = new Exam();
        exam.setName(name);
        exam.setTeacher(teacher);
        exam.setTargetSection(targetSection);
        exam.setTargetYear(targetYear);

        return examRepository.save(exam);
    }

    public List<Exam> getExamsForStudent(String section, Integer year) {
        return examRepository.findAll().stream()
                .filter(exam -> (exam.getTargetSection() == null || exam.getTargetSection().equalsIgnoreCase(section))
                        &&
                        (exam.getTargetYear() == null || exam.getTargetYear().equals(year)))
                .toList();
    }

    public void addQuestion(Long examId, String questionType, String textContent, MultipartFile imageFile,
            String modelAnswer, MultipartFile modelAnswerImage, Double maxScore, String keywords) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));

        Question question = new Question();
        question.setExam(exam);
        question.setQuestionType(Question.QuestionType.valueOf(questionType));
        question.setKeywords(keywords);

        // Handle Model Answer (Text or Image)
        if (modelAnswerImage != null && !modelAnswerImage.isEmpty()) {
            String fileName = fileStorageService.storeFile(modelAnswerImage);
            question.setModelAnswerImagePath(fileName);

            // Extract text from model answer image
            try {
                String extractedText = fireworksVisionService.extractText(modelAnswerImage);
                if (extractedText != null && !extractedText.isEmpty()) {
                    question.setModelAnswer(extractedText);
                    System.out.println("Extracted text from model answer image: "
                            + extractedText.substring(0, Math.min(extractedText.length(), 50)) + "...");
                } else {
                    System.err.println("Warning: Fireworks AI returned empty text for model answer image: " + fileName);
                    question.setModelAnswer("[Image Model Answer]");
                }
            } catch (Exception e) {
                System.err.println("Error extracting text from model answer image " + fileName + ": " + e.getMessage());
                e.printStackTrace();
                question.setModelAnswer("[Image Model Answer]");
            }
        } else {
            question.setModelAnswer(modelAnswer);
        }

        question.setMaxScore(maxScore != null ? maxScore : 10.0);

        if (Question.QuestionType.valueOf(questionType) == Question.QuestionType.TEXT) {
            question.setTextContent(textContent);
        } else if (Question.QuestionType.valueOf(questionType) == Question.QuestionType.IMAGE) {
            if (imageFile != null && !imageFile.isEmpty()) {
                String fileName = fileStorageService.storeFile(imageFile);
                question.setImagePath(fileName);

                // Extract text from the question image
                try {
                    String extractedText = fireworksVisionService.extractText(imageFile);
                    if (extractedText != null && !extractedText.isEmpty()) {
                        question.setTextContent(extractedText);
                        System.out.println("Extracted text from question image: "
                                + extractedText.substring(0, Math.min(extractedText.length(), 50)) + "...");
                    } else {
                        System.err.println("Warning: Fireworks AI returned empty text for question image: " + fileName);
                        question.setTextContent("[Image Question]");
                    }
                } catch (Exception e) {
                    System.err.println("Error extracting text from question image " + fileName + ": " + e.getMessage());
                    e.printStackTrace();
                    question.setTextContent("[Image Question]");
                }
            } else {
                throw new RuntimeException("Image file is required for IMAGE question type");
            }
        }

        question = questionRepository.save(question);

        // Store model answer in Pinecone
        gradingService.storeModelAnswer(question.getId(), modelAnswer, keywords);
    }

    public Exam getExamById(Long id) {
        return examRepository.findById(id).orElseThrow(() -> new RuntimeException("Exam not found"));
    }

    @Autowired
    private NotificationService notificationService;

    @org.springframework.transaction.annotation.Transactional
    public Submission submitExam(Long examId, String username, Map<Long, String> textAnswers,
            Map<Long, MultipartFile> imageAnswers) {
        System.out.println("Starting exam submission for user: " + username + ", examId: " + examId);
        Exam exam = getExamById(examId);
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Submission submission = new Submission();
        submission.setExam(exam);
        submission.setStudent(student);
        submission.setSubmittedAt(LocalDateTime.now());
        submission = submissionRepository.save(submission);
        System.out.println("Created submission with ID: " + submission.getId());

        for (Question question : exam.getQuestions()) {
            Answer answer = new Answer();
            answer.setSubmission(submission);
            answer.setQuestion(question);

            String textAns = textAnswers.get(question.getId());
            MultipartFile imgAns = imageAnswers.get(question.getId());
            String answerTextForGrading = "";

            if (imgAns != null && !imgAns.isEmpty()) {
                answer.setAnswerType(Answer.AnswerType.IMAGE);
                String fileName = fileStorageService.storeFile(imgAns);
                answer.setImagePath(fileName);
                System.out.println("Stored image answer: " + fileName);

                // Convert image to text using Fireworks AI
                try {
                    answerTextForGrading = fireworksVisionService.extractText(imgAns);
                    if (answerTextForGrading == null || answerTextForGrading.isEmpty()) {
                        answerTextForGrading = "";
                        System.err.println("Warning: Fireworks AI returned empty text for image: " + fileName);
                    } else {
                        System.out.println("Extracted text from image: "
                                + answerTextForGrading.substring(0, Math.min(answerTextForGrading.length(), 50))
                                + "...");
                    }
                } catch (Exception e) {
                    System.err.println("Error extracting text from image " + fileName + ": " + e.getMessage());
                    e.printStackTrace();
                    answerTextForGrading = "";
                }
                answer.setTextContent(answerTextForGrading);
            } else if (textAns != null && !textAns.isEmpty()) {
                answer.setAnswerType(Answer.AnswerType.TEXT);
                answer.setTextContent(textAns);
                answerTextForGrading = textAns;
            } else {
                continue;
            }

            // Grade the answer
            try {
                AI.PaperGraderSystem.dto.GradingResult gradingResult = gradingService.gradeAnswer(question.getId(),
                        answerTextForGrading);
                answer.setScore(gradingResult.getScore());
                answer.setJustification(gradingResult.getJustification());
                answer.setLesson(gradingResult.getLesson());
                System.out.println(
                        "Graded answer for question " + question.getId() + ": score=" + gradingResult.getScore());
            } catch (Exception e) {
                System.err.println("Error grading answer for question " + question.getId() + ": " + e.getMessage());
                e.printStackTrace();
                answer.setScore(0.0); // Default to 0 if grading fails
                answer.setJustification("Grading failed due to an error.");
                answer.setLesson("No lesson available.");
            }

            answerRepository.save(answer);
            submission.getAnswers().add(answer);
        }

        // Calculate Grade
        double totalScore = submission.getTotalScore();
        double totalMaxScore = exam.getQuestions().stream()
                .mapToDouble(q -> q.getMaxScore() != null ? q.getMaxScore() : 10.0)
                .sum();

        double percentage = (totalScore / totalMaxScore) * 100;
        String grade;
        if (percentage >= 90)
            grade = "A";
        else if (percentage >= 80)
            grade = "B";
        else if (percentage >= 60)
            grade = "C";
        else if (percentage >= 40)
            grade = "D";
        else
            grade = "F";

        submission.setGrade(grade);
        submissionRepository.save(submission);

        System.out.println("Exam submission completed. Total score: " + totalScore + ", Grade: " + grade);

        // Send failure notification if grade is F
        if ("F".equals(grade)) {
            double passingScore = totalMaxScore * 0.40;
            notificationService.sendFailureNotification(
                    student.getUsername(), // Using username as name for now, ideally should be full name
                    student.getEmail(),
                    totalScore,
                    passingScore,
                    "Student failed the exam " + exam.getName() + ". Needs improvement.");
        }

        return submission;
    }

    @org.springframework.transaction.annotation.Transactional(readOnly = true)
    public List<Submission> getSubmissionsForExam(Long examId) {
        Exam exam = getExamById(examId);
        return submissionRepository.findByExam(exam);
    }

    public Submission getSubmission(Long submissionId) {
        return submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
    }

    @org.springframework.transaction.annotation.Transactional(readOnly = true)
    public List<Submission> getSubmissionsForStudent(String username) {
        System.out.println("ExamService: Fetching submissions for student username: [" + username + "]");
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> {
                    System.err.println("ExamService: Student not found in DB for username: [" + username + "]");
                    return new RuntimeException("Student not found");
                });
        return submissionRepository.findByStudent(student);
    }

    public Submission getSubmissionByExamAndStudent(Long examId, String username) {
        Exam exam = getExamById(examId);
        User student = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return submissionRepository.findByExamAndStudent(exam, student)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
    }

    @org.springframework.transaction.annotation.Transactional
    public void overruleAnswer(Long answerId, Double newScore, String newJustification) {
        Answer answer = answerRepository.findById(answerId)
                .orElseThrow(() -> new RuntimeException("Answer not found"));

        answer.setScore(newScore);
        answer.setJustification(newJustification);
        answer.setGradedBy("TEACHER");

        // Generate new lesson based on teacher's feedback
        try {
            String lesson = gradingService.getAiService().generateLesson(
                    answer.getQuestion().getTextContent(),
                    answer.getTextContent(),
                    newScore,
                    newJustification);
            answer.setLesson(lesson);
        } catch (Exception e) {
            System.err.println("Error generating lesson for overruled answer: " + e.getMessage());
            answer.setLesson("Teacher overruled the grade. Please review the justification.");
        }

        answerRepository.save(answer);

        // Recalculate submission total score - Not needed as it is calculated
        // dynamically in Submission entity
        // Submission submission = answer.getSubmission();
        // double totalScore = submission.getAnswers().stream()
        // .mapToDouble(a -> a.getScore() != null ? a.getScore() : 0.0)
        // .sum();
        // submission.setTotalScore(totalScore);
        // submissionRepository.save(submission);
    }
}
