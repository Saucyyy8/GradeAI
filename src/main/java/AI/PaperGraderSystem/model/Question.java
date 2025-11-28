package AI.PaperGraderSystem.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "questions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "exam_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonBackReference
    @lombok.ToString.Exclude
    private Exam exam;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private QuestionType questionType;

    @Column(columnDefinition = "TEXT")
    private String textContent;

    private String imagePath;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String modelAnswer;

    private String modelAnswerImagePath;

    @Column(nullable = false)
    private Double maxScore = 10.0;

    @Column(columnDefinition = "TEXT")
    private String keywords;

    public enum QuestionType {
        TEXT,
        IMAGE
    }
}
