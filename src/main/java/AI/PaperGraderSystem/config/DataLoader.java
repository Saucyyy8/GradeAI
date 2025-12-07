package AI.PaperGraderSystem.config;

import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataLoader {

    @Bean
    public CommandLineRunner loadData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByUsername("teacher").isEmpty()) {
                User teacher = new User();
                teacher.setUsername("teacher");
                teacher.setPassword(passwordEncoder.encode("password"));
                teacher.setRole("ROLE_TEACHER");
                teacher.setEmail("teacher@example.com");
                userRepository.save(teacher);
                System.out.println("Default teacher user created: username=teacher, password=password");
            }
        };
    }
}
