package AI.PaperGraderSystem.service;

import AI.PaperGraderSystem.dto.UserRegistrationDto;
import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public void registerNewUser(UserRegistrationDto registrationDto) {
        if (userRepository.findByUsername(registrationDto.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }
        if (userRepository.findByEmail(registrationDto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setUsername(registrationDto.getUsername());
        user.setEmail(registrationDto.getEmail());
        user.setPassword(passwordEncoder.encode(registrationDto.getPassword()));

        // Ensure role has ROLE_ prefix
        String role = registrationDto.getRole().toUpperCase();
        if (!role.startsWith("ROLE_")) {
            role = "ROLE_" + role;
        }
        user.setRole(role);

        if ("ROLE_STUDENT".equals(role)) {
            user.setSection(registrationDto.getSection());
            user.setStudentYear(registrationDto.getStudentYear());
        }

        userRepository.save(user);
    }
}
