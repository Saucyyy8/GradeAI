package AI.PaperGraderSystem.controller.api;

import AI.PaperGraderSystem.model.User;
import AI.PaperGraderSystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class ApiAuthController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/me")
    public Map<String, Object> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        Map<String, Object> response = new HashMap<>();
        if (userDetails == null) {
            System.out.println("ApiAuthController: userDetails is null");
            response.put("authenticated", false);
            return response;
        }

        System.out
                .println("ApiAuthController: Fetching user details for username: [" + userDetails.getUsername() + "]");
        User user = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> {
                    System.err.println("ApiAuthController: User not found in DB for username: ["
                            + userDetails.getUsername() + "]");
                    return new RuntimeException("User not found");
                });

        response.put("authenticated", true);
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        response.put("email", user.getEmail());
        response.put("section", user.getSection());
        response.put("studentYear", user.getStudentYear());
        return response;
    }
}
