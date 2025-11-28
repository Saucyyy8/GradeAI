package AI.PaperGraderSystem.controller;

import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.repository.UserRepository;
import AI.PaperGraderSystem.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

@Controller
@RequestMapping("/student")
public class StudentController {

    @Autowired
    private ExamService examService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/dashboard")
    public String dashboard(@AuthenticationPrincipal UserDetails userDetails, Model model) {
        User student = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        List<Exam> exams = examService.getExamsForStudent(student.getSection(), student.getStudentYear());

        List<AI.PaperGraderSystem.model.Submission> submissions = examService
                .getSubmissionsForStudent(userDetails.getUsername());
        java.util.Map<Long, Double> examScores = new java.util.HashMap<>();

        for (AI.PaperGraderSystem.model.Submission submission : submissions) {
            // Calculate total score for the submission
            double totalScore = submission.getAnswers().stream()
                    .mapToDouble(AI.PaperGraderSystem.model.Answer::getScore)
                    .sum();
            examScores.put(submission.getExam().getId(), totalScore);
        }

        model.addAttribute("exams", exams);
        model.addAttribute("examScores", examScores);
        return "student_dashboard";
    }

    @GetMapping("/exams/{id}")
    public String viewExam(@PathVariable Long id, Model model) {
        Exam exam = examService.getExamById(id);
        model.addAttribute("exam", exam);
        return "view_exam";
    }

    @org.springframework.web.bind.annotation.PostMapping("/exams/{id}/submit")
    public String submitExam(@PathVariable Long id,
            @org.springframework.web.bind.annotation.RequestParam java.util.Map<String, String> allParams,
            org.springframework.web.multipart.MultipartHttpServletRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        java.util.Map<Long, String> textAnswers = new java.util.HashMap<>();
        java.util.Map<Long, org.springframework.web.multipart.MultipartFile> imageAnswers = new java.util.HashMap<>();

        for (java.util.Map.Entry<String, String> entry : allParams.entrySet()) {
            if (entry.getKey().startsWith("textAnswer_")) {
                Long questionId = Long.parseLong(entry.getKey().substring("textAnswer_".length()));
                textAnswers.put(questionId, entry.getValue());
            }
        }

        java.util.Iterator<String> fileNames = request.getFileNames();
        while (fileNames.hasNext()) {
            String fileName = fileNames.next();
            if (fileName.startsWith("imageAnswer_")) {
                Long questionId = Long.parseLong(fileName.substring("imageAnswer_".length()));
                org.springframework.web.multipart.MultipartFile file = request.getFile(fileName);
                if (file != null && !file.isEmpty()) {
                    imageAnswers.put(questionId, file);
                }
            }
        }

        examService.submitExam(id, userDetails.getUsername(), textAnswers, imageAnswers);
        return "redirect:/student/dashboard";
    }
}
