package AI.PaperGraderSystem.controller;

import AI.PaperGraderSystem.service.AiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai-test")
public class AiTestController {

    private final AiService aiService;

    @Autowired
    public AiTestController(AiService aiService) {
        this.aiService = aiService;
    }

    @GetMapping("/hint")
    public String getHint(@RequestParam String problem, @RequestParam String solution) {
        return aiService.getChatCompletion(solution, problem);
    }
}
