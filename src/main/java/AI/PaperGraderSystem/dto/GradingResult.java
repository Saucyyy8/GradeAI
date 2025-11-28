package AI.PaperGraderSystem.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GradingResult {
    private Double score;
    private String justification;
    private String lesson;
}
