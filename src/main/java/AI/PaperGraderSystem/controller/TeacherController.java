package AI.PaperGraderSystem.controller;

import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.Submission;
import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Controller
@RequestMapping("/teacher")
public class TeacherController {

    @Autowired
    private ExamService examService;

    @GetMapping("/dashboard")
    public String dashboard(@AuthenticationPrincipal UserDetails userDetails, Model model) {
        List<Exam> exams = examService.getExamsForTeacher(userDetails.getUsername());
        model.addAttribute("exams", exams);
        return "teacher_dashboard";
    }

    @GetMapping("/exams/create")
    public String showCreateExamForm() {
        return "create_exam";
    }

    @PostMapping("/exams/create")
    public String createExam(@RequestParam String name,
            @RequestParam(required = false) String targetSection,
            @RequestParam(required = false) Integer targetYear,
            @AuthenticationPrincipal UserDetails userDetails) {
        examService.createExam(name, userDetails.getUsername(), targetSection, targetYear);
        return "redirect:/teacher/dashboard";
    }

    @GetMapping("/exams/{id}/add-question")
    public String showAddQuestionForm(@PathVariable Long id, Model model) {
        Exam exam = examService.getExamById(id);
        model.addAttribute("exam", exam);
        return "add_question";
    }

    @PostMapping("/exams/{id}/add-question")
    public String addQuestion(@PathVariable Long id,
            @RequestParam String questionType,
            @RequestParam(required = false) String textContent,
            @RequestParam(required = false) MultipartFile imageFile,
            @RequestParam(required = false) String modelAnswer,
            @RequestParam(required = false) MultipartFile modelAnswerImage,
            @RequestParam(required = false, defaultValue = "10.0") Double maxScore,
            @RequestParam(required = false) String keywords) {
        examService.addQuestion(id, questionType, textContent, imageFile, modelAnswer, modelAnswerImage, maxScore,
                keywords);
        return "redirect:/teacher/dashboard";
    }

    @GetMapping("/exams/{id}")
    public String viewExam(@PathVariable Long id, Model model) {
        Exam exam = examService.getExamById(id);
        model.addAttribute("exam", exam);
        return "teacher_view_exam";
    }

    @GetMapping("/exams/{id}/submissions")
    public String listSubmissions(@PathVariable Long id, Model model) {
        Exam exam = examService.getExamById(id);
        List<Submission> submissions = examService.getSubmissionsForExam(id);
        model.addAttribute("exam", exam);
        model.addAttribute("submissions", submissions);
        return "teacher_exam_submissions";
    }

    @GetMapping("/submissions/{id}")
    public String viewSubmission(@PathVariable Long id, Model model) {
        Submission submission = examService.getSubmission(id);
        model.addAttribute("submission", submission);
        return "teacher_view_submission";
    }
}
