package AI.PaperGraderSystem.controller.api;

import AI.PaperGraderSystem.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/teacher")
    public Map<String, Object> getTeacherAnalytics(@AuthenticationPrincipal UserDetails userDetails) {
        return analyticsService.getTeacherAnalytics(userDetails.getUsername());
    }

    @GetMapping("/student")
    public Map<String, Object> getStudentAnalytics(@AuthenticationPrincipal UserDetails userDetails) {
        return analyticsService.getStudentAnalytics(userDetails.getUsername());
    }
}
