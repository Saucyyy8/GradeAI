package AI.PaperGraderSystem.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.time.Duration;

@Service
public class FireworksVisionService {

    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    private final String apiUrl;

    @Value("${fireworks.api.key}")
    private String apiKey;

    public FireworksVisionService(WebClient.Builder webClientBuilder,
            @Value("${fireworks.api.url}") String apiUrl,
            ObjectMapper objectMapper) {
        this.webClient = webClientBuilder.build();
        this.apiUrl = apiUrl;
        this.objectMapper = objectMapper;
    }

    public String extractText(MultipartFile file) {
        try {
            String base64Image = Base64.getEncoder().encodeToString(file.getBytes());
            String imageUrl = "data:" + file.getContentType() + ";base64," + base64Image;

            // Construct the payload for Llama 3.2 11B Vision Instruct
            Map<String, Object> payload = Map.of(
                    "model", "accounts/fireworks/models/qwen2p5-vl-32b-instruct",
                    "messages", List.of(
                            Map.of(
                                    "role", "user",
                                    "content", List.of(
                                            Map.of(
                                                    "type", "text",
                                                    "text",
                                                    "Extract all the text from this image. Return ONLY the extracted text, no conversational filler."),
                                            Map.of(
                                                    "type", "image_url",
                                                    "image_url", Map.of("url", imageUrl))))),
                    "max_tokens", 4096);

            JsonNode response = webClient.post()
                    .uri(apiUrl)
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(payload)
                    .retrieve()
                    .bodyToMono(JsonNode.class)
                    .block(Duration.ofSeconds(90));

            if (response != null && response.has("choices") && response.get("choices").size() > 0) {
                JsonNode contentNode = response.get("choices").get(0).path("message").path("content");
                if (!contentNode.isMissingNode()) {
                    return contentNode.asText().trim();
                }
            }

            System.err.println("Fireworks AI response missing content: " + response);
            return "";

        } catch (Exception e) {
            System.err.println("Error calling Fireworks AI: " + e.getMessage());
            e.printStackTrace();
            return "";
        }
    }
}
