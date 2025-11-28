package AI.PaperGraderSystem.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.HashMap;
import java.util.Map;

@Service
public class NotificationService {

    private final RestTemplate restTemplate = new RestTemplate();
    private final String WEBHOOK_URL = "http://localhost:4001/webhook/email";

    public void sendFailureNotification(String name, String email, double score, double passingScore, String remarks) {
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("name", name);
            payload.put("email", email);
            payload.put("score", score);
            payload.put("passingScore", passingScore);
            payload.put("remarks", remarks);

            System.out.println("Sending failure notification to webhook: " + WEBHOOK_URL);
            restTemplate.postForObject(WEBHOOK_URL, payload, String.class);
            System.out.println("Failure notification sent successfully.");
        } catch (Exception e) {
            System.err.println("Failed to send failure notification: " + e.getMessage());
            e.printStackTrace();
        }
    }

    @org.springframework.beans.factory.annotation.Autowired
    private AI.PaperGraderSystem.repository.ReEvaluationRepository reEvaluationRepository;

    public void sendReEvaluationRequest(AI.PaperGraderSystem.model.User student,
            AI.PaperGraderSystem.model.User teacher,
            AI.PaperGraderSystem.model.Exam exam, double score, double expectedScore, String reason,
            double passingScore) {
        try {
            // Save to Database
            AI.PaperGraderSystem.model.ReEvaluationRequest request = new AI.PaperGraderSystem.model.ReEvaluationRequest();
            request.setStudent(student);
            request.setExam(exam);
            request.setCurrentScore(score);
            request.setExpectedScore(expectedScore);
            request.setReason(reason);
            request.setStatus(AI.PaperGraderSystem.model.ReEvaluationRequest.RequestStatus.PENDING);
            request.setCreatedAt(java.time.LocalDateTime.now());
            reEvaluationRepository.save(request);
            System.out.println("Re-evaluation request saved to database.");

            // Send Webhook
            Map<String, Object> body = new HashMap<>();
            body.put("studentName", student.getUsername()); // Ideally full name
            body.put("studentEmail", student.getEmail());
            body.put("teacherName", teacher.getUsername()); // Ideally full name
            body.put("teacherEmail", teacher.getEmail());
            body.put("examName", exam.getName());
            body.put("score", score);
            body.put("expectedScore", expectedScore);
            body.put("reason", reason);
            body.put("passingScore", passingScore);

            Map<String, Object> payload = new HashMap<>();
            payload.put("body", body);

            String revalWebhookUrl = "http://localhost:4001/webhook/reval";
            System.out.println("Sending re-evaluation request to webhook: " + revalWebhookUrl);
            restTemplate.postForObject(revalWebhookUrl, payload, String.class);
            System.out.println("Re-evaluation request sent successfully.");
        } catch (Exception e) {
            System.err.println("Failed to send re-evaluation request: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
