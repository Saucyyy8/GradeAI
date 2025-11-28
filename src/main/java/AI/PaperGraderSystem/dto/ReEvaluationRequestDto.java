package AI.PaperGraderSystem.dto;

import lombok.Data;

@Data
public class ReEvaluationRequestDto {
    private Long examId;
    private Double expectedScore;
    private String reason;
}
