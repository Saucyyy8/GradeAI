package AI.PaperGraderSystem.dto;

import lombok.Data;

@Data
public class UserRegistrationDto {
    private String username;
    private String password;
    private String email;
    private String role; // "TEACHER" or "STUDENT"
    private String section;
    private Integer studentYear;
}
