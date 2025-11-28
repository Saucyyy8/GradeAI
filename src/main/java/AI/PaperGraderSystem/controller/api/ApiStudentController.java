package AI.PaperGraderSystem.controller.api;

import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.Submission;
import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.repository.UserRepository;
import AI.PaperGraderSystem.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartHttpServletRequest;

import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
public class ApiStudentController {

    @Autowired
    private ExamService examService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/exams")
    public List<Exam> getExams(@AuthenticationPrincipal UserDetails userDetails) {
        User student = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Student not found"));
        return examService.getExamsForStudent(student.getSection(), student.getStudentYear());
    }

    @GetMapping("/submissions")
    public List<Submission> getSubmissions(@AuthenticationPrincipal UserDetails userDetails) {
        System.out.println("Fetching submissions for student: " + userDetails.getUsername());
        try {
            List<Submission> submissions = examService.getSubmissionsForStudent(userDetails.getUsername());
            System.out.println("Found " + submissions.size() + " submissions.");
            return submissions;
        } catch (Exception e) {
            System.err.println("Error fetching submissions: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @PostMapping("/exams/{id}/submit")
    public org.springframework.http.ResponseEntity<Submission> submitExam(@PathVariable Long id,
            @RequestParam Map<String, String> allParams,
            MultipartHttpServletRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        System.out.println(
                "Received exam submission request for examId: " + id + " from user: " + userDetails.getUsername());

        Map<Long, String> textAnswers = new HashMap<>();
        Map<Long, org.springframework.web.multipart.MultipartFile> imageAnswers = new HashMap<>();

        for (Map.Entry<String, String> entry : allParams.entrySet()) {
            if (entry.getKey().startsWith("textAnswer_")) {
                try {
                    Long questionId = Long.parseLong(entry.getKey().substring("textAnswer_".length()));
                    textAnswers.put(questionId, entry.getValue());
                } catch (NumberFormatException e) {
                    System.err.println("Invalid text answer key: " + entry.getKey());
                }
            }
        }

        Iterator<String> fileNames = request.getFileNames();
        while (fileNames.hasNext()) {
            String fileName = fileNames.next();
            if (fileName.startsWith("imageAnswer_")) {
                try {
                    Long questionId = Long.parseLong(fileName.substring("imageAnswer_".length()));
                    org.springframework.web.multipart.MultipartFile file = request.getFile(fileName);
                    if (file != null && !file.isEmpty()) {
                        imageAnswers.put(questionId, file);
                    }
                } catch (NumberFormatException e) {
                    System.err.println("Invalid image answer key: " + fileName);
                }
            }
        }

        try {
            Submission submission = examService.submitExam(id, userDetails.getUsername(), textAnswers, imageAnswers);
            return org.springframework.http.ResponseEntity.ok(submission);
        } catch (Exception e) {
            System.err.println("Error in submitExam controller: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @Autowired
    private AI.PaperGraderSystem.service.NotificationService notificationService;

    @PostMapping("/re-evaluation")
    public org.springframework.http.ResponseEntity<?> requestReEvaluation(
            @RequestBody AI.PaperGraderSystem.dto.ReEvaluationRequestDto requestDto,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            User student = userRepository.findByUsername(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("Student not found"));

            Submission submission = examService.getSubmissionByExamAndStudent(requestDto.getExamId(),
                    userDetails.getUsername());
            Exam exam = submission.getExam();
            User teacher = exam.getTeacher();

            double totalMaxScore = exam.getQuestions().stream()
                    .mapToDouble(q -> q.getMaxScore() != null ? q.getMaxScore() : 10.0)
                    .sum();
            double passingScore = totalMaxScore * 0.40;

            notificationService.sendReEvaluationRequest(
                    student,
                    teacher,
                    exam,
                    submission.getTotalScore(),
                    requestDto.getExpectedScore(),
                    requestDto.getReason(),
                    passingScore);
            Map<String, String> response = new HashMap<>();
            response.put("status", "success");
            response.put("message", "Re-evaluation request sent successfully");
            return org.springframework.http.ResponseEntity.ok(response);

        } catch (Exception e) {
            System.err.println("Error processing re-evaluation request: " + e.getMessage());
            e.printStackTrace();
            return org.springframework.http.ResponseEntity.badRequest()
                    .body("Failed to send request: " + e.getMessage());
        }
    }
}
