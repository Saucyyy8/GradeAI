package AI.PaperGraderSystem.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class LoginController {

    @Autowired
    private AI.PaperGraderSystem.service.UserService userService;

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/signup")
    public String signup(org.springframework.ui.Model model) {
        model.addAttribute("user", new AI.PaperGraderSystem.dto.UserRegistrationDto());
        return "signup";
    }

    @PostMapping("/signup")
    public String registerUser(@ModelAttribute("user") AI.PaperGraderSystem.dto.UserRegistrationDto userDto,
            org.springframework.ui.Model model) {
        try {
            userService.registerNewUser(userDto);
            return "redirect:/login?success";
        } catch (RuntimeException e) {
            model.addAttribute("error", e.getMessage());
            model.addAttribute("user", userDto); // Preserve form data
            return "signup";
        }
    }

    @GetMapping("/")
    public String home(
            @org.springframework.security.core.annotation.AuthenticationPrincipal org.springframework.security.core.userdetails.UserDetails userDetails) {
        if (userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_TEACHER"))) {
            return "redirect:/teacher/dashboard";
        } else if (userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_STUDENT"))) {
            return "redirect:/student/dashboard";
        }
        return "home";
    }
}
