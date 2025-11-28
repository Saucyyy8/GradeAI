package AI.PaperGraderSystem.service;

import AI.PaperGraderSystem.model.Exam;
import AI.PaperGraderSystem.model.ReEvaluationRequest;
import AI.PaperGraderSystem.model.Submission;
import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.repository.ExamRepository;
import AI.PaperGraderSystem.repository.ReEvaluationRepository;
import AI.PaperGraderSystem.repository.SubmissionRepository;
import AI.PaperGraderSystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

        @Autowired
        private ExamRepository examRepository;

        @Autowired
        private SubmissionRepository submissionRepository;

        @Autowired
        private ReEvaluationRepository reEvaluationRepository;

        @Autowired
        private UserRepository userRepository;

        public Map<String, Object> getTeacherAnalytics(String username) {
                User teacher = userRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("Teacher not found"));

                List<Exam> exams = examRepository.findByTeacher(teacher);
                long totalExams = exams.size();

                List<Submission> allSubmissions = exams.stream()
                                .flatMap(exam -> submissionRepository.findByExam(exam).stream())
                                .collect(Collectors.toList());

                long totalStudentsGraded = allSubmissions.stream()
                                .map(Submission::getStudent)
                                .distinct()
                                .count();

                long pendingReevaluations = reEvaluationRepository
                                .countByStatus(ReEvaluationRequest.RequestStatus.PENDING);

                // Calculate Stats
                double totalScoreSum = 0;
                double maxScore = 0;
                double minScore = Double.MAX_VALUE;
                int passCount = 0;
                int failCount = 0;

                for (Submission s : allSubmissions) {
                        double totalMax = s.getExam().getQuestions().stream()
                                        .mapToDouble(q -> q.getMaxScore() != null ? q.getMaxScore() : 10.0)
                                        .sum();
                        double percentage = (s.getTotalScore() / totalMax) * 100;

                        totalScoreSum += percentage;
                        if (percentage > maxScore)
                                maxScore = percentage;
                        if (percentage < minScore)
                                minScore = percentage;

                        if (percentage >= 40)
                                passCount++;
                        else
                                failCount++;
                }

                double averageScore = allSubmissions.isEmpty() ? 0 : totalScoreSum / allSubmissions.size();
                if (allSubmissions.isEmpty())
                        minScore = 0;

                double passPercentage = allSubmissions.isEmpty() ? 0
                                : ((double) passCount / allSubmissions.size()) * 100;

                Map<String, Object> stats = new HashMap<>();
                stats.put("totalExams", totalExams);
                stats.put("totalStudentsGraded", totalStudentsGraded);
                stats.put("pendingReevaluations", pendingReevaluations);
                stats.put("passPercentage", Math.round(passPercentage * 10.0) / 10.0);
                stats.put("averageScore", Math.round(averageScore * 10.0) / 10.0);
                stats.put("highestScore", Math.round(maxScore * 10.0) / 10.0);
                stats.put("lowestScore", Math.round(minScore * 10.0) / 10.0);
                stats.put("passCount", passCount);
                stats.put("failCount", failCount);
                stats.put("totalSubmissions", allSubmissions.size());

                return stats;
        }

        public Map<String, Object> getStudentAnalytics(String username) {
                User student = userRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("Student not found"));

                List<Submission> submissions = submissionRepository.findByStudent(student);
                long examsTaken = submissions.size();

                double totalScoreSum = 0;
                double maxScore = 0;
                double minScore = Double.MAX_VALUE;
                int passCount = 0;
                int failCount = 0;

                for (Submission s : submissions) {
                        double totalMax = s.getExam().getQuestions().stream()
                                        .mapToDouble(q -> q.getMaxScore() != null ? q.getMaxScore() : 10.0)
                                        .sum();
                        double percentage = (s.getTotalScore() / totalMax) * 100;

                        totalScoreSum += percentage;
                        if (percentage > maxScore)
                                maxScore = percentage;
                        if (percentage < minScore)
                                minScore = percentage;

                        if (percentage >= 40)
                                passCount++;
                        else
                                failCount++;
                }

                double averageScore = submissions.isEmpty() ? 0 : totalScoreSum / submissions.size();
                if (submissions.isEmpty())
                        minScore = 0;

                // Score trend (last 5 exams)
                List<Map<String, Object>> trend = submissions.stream()
                                .sorted((s1, s2) -> s1.getSubmittedAt().compareTo(s2.getSubmittedAt()))
                                .limit(5)
                                .map(s -> {
                                        Map<String, Object> point = new HashMap<>();
                                        point.put("examName", s.getExam().getName());
                                        point.put("score", s.getTotalScore());
                                        return point;
                                })
                                .collect(Collectors.toList());

                Map<String, Object> stats = new HashMap<>();
                stats.put("examsTaken", examsTaken);
                stats.put("averageScore", Math.round(averageScore * 10.0) / 10.0); // Round to 1 decimal
                stats.put("highestScore", Math.round(maxScore * 10.0) / 10.0);
                stats.put("lowestScore", Math.round(minScore * 10.0) / 10.0);
                stats.put("passCount", passCount);
                stats.put("failCount", failCount);
                stats.put("scoreTrend", trend);

                return stats;
        }
}
