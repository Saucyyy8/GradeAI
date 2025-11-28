package AI.PaperGraderSystem.service;

import AI.PaperGraderSystem.model.Question;
import AI.PaperGraderSystem.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GradingService {

    @Autowired
    @lombok.Getter
    private AiService aiService;

    @Autowired
    private QuestionRepository questionRepository;

    public void storeModelAnswer(Long questionId, String modelAnswer, String keywords) {
        // In a real implementation with Pinecone, we would generate embeddings here and
        // store them along with the metadata (keywords).
        // For now, we rely on the database storage of the model answer.
        System.out.println("Model answer for question " + questionId + " stored/indexed (simulated). Keywords: "
                + (keywords != null ? keywords : "None"));
    }

    public AI.PaperGraderSystem.dto.GradingResult gradeAnswer(Long questionId, String studentAnswer) {
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new RuntimeException("Question not found"));

        String modelAnswer = question.getModelAnswer();
        if (modelAnswer == null || modelAnswer.isEmpty()) {
            System.err.println("No model answer found for question " + questionId);
            return new AI.PaperGraderSystem.dto.GradingResult(0.0, "No model answer found.", "No lesson available.");
        }

        System.out.println("Grading answer for question " + questionId + " using AI...");
        AI.PaperGraderSystem.dto.GradingResult gradingResult = aiService.gradeAnswer(questionId, modelAnswer,
                studentAnswer, question.getKeywords());

        // Scale the score to the question's max score (default 10)
        // AI returns 0-10. We map it to 0-maxScore.
        double maxScore = question.getMaxScore() != null ? question.getMaxScore() : 10.0;
        double finalScore = (gradingResult.getScore() / 10.0) * maxScore;

        // Round to 1 decimal place
        finalScore = Math.round(finalScore * 10.0) / 10.0;
        gradingResult.setScore(finalScore);

        System.out.println("AI Score (0-10): " + gradingResult.getScore() + ", Max Score: " + maxScore
                + ", Final Score: " + finalScore);
        return gradingResult;
    }
}
