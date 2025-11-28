package AI.PaperGraderSystem.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(unique = true, nullable = false)
    private String email;

    private String role; // e.g., "ROLE_TEACHER", "ROLE_STUDENT"

    private String section; // e.g., "A", "B"
    @Column(name = "student_year")
    private Integer studentYear; // e.g., 1, 2, 3, 4
}
