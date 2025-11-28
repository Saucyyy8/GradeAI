package AI.PaperGraderSystem.controller.api;

import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.Submission;
import AI.PaperGraderSystem.service.ExamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/teacher")
public class ApiTeacherController {

    @Autowired
    private ExamService examService;

    @GetMapping("/exams")
    public List<Exam> getExams(@AuthenticationPrincipal UserDetails userDetails) {
        return examService.getExamsForTeacher(userDetails.getUsername());
    }

    @PostMapping("/exams")
    public Exam createExam(@RequestBody Map<String, Object> payload,
            @AuthenticationPrincipal UserDetails userDetails) {
        String name = (String) payload.get("name");
        String targetSection = (String) payload.get("targetSection");
        Integer targetYear = payload.get("targetYear") != null ? Integer.parseInt(payload.get("targetYear").toString())
                : null;

        return examService.createExam(name, userDetails.getUsername(), targetSection, targetYear);
    }

    @GetMapping("/exams/{id}")
    public Exam getExam(@PathVariable Long id) {
        return examService.getExamById(id);
    }

    @PostMapping("/exams/{id}/questions")
    public void addQuestion(@PathVariable Long id,
            @RequestParam String questionType,
            @RequestParam(required = false) String textContent,
            @RequestParam(required = false) MultipartFile imageFile,
            @RequestParam(required = false) String modelAnswer,
            @RequestParam(required = false) MultipartFile modelAnswerImage,
            @RequestParam(required = false, defaultValue = "10.0") Double maxScore,
            @RequestParam(required = false) String keywords) {
        examService.addQuestion(id, questionType, textContent, imageFile, modelAnswer, modelAnswerImage, maxScore,
                keywords);
    }

    @GetMapping("/exams/{id}/submissions")
    public List<Submission> getSubmissions(@PathVariable Long id) {
        return examService.getSubmissionsForExam(id);
    }

    @PostMapping("/answers/{id}/overrule")
    public void overruleAnswer(@PathVariable Long id,
            @RequestBody Map<String, Object> payload) {
        Double score = Double.parseDouble(payload.get("score").toString());
        String justification = (String) payload.get("justification");
        examService.overruleAnswer(id, score, justification);
    }
}
