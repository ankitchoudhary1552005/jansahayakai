package com.jansahayak.controller;

import com.jansahayak.entity.Scheme;
import com.jansahayak.repository.SchemeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {

    @Autowired
    private SchemeRepository schemeRepository;

    @PostMapping("/query")
    public ResponseEntity<?> handleQuery(@RequestBody Map<String, String> payload) {
        String message = payload.get("message");
        String lang = payload.getOrDefault("language", "en");

        if (message == null || message.trim().isEmpty()) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "Message content is required.");
            return ResponseEntity.badRequest().body(err);
        }

        String q = message.toLowerCase();
        List<Scheme> allSchemes = schemeRepository.findAll();
        Optional<Scheme> matched = allSchemes.stream().filter(s ->
            q.contains(s.getTitle().toLowerCase()) ||
            q.contains(s.getCategory().toLowerCase()) ||
            (q.contains("farmer") && s.getCategory().equalsIgnoreCase("Agriculture")) ||
            ((q.contains("student") || q.contains("scholarship")) && s.getCategory().equalsIgnoreCase("Education")) ||
            ((q.contains("health") || q.contains("hospital")) && s.getCategory().equalsIgnoreCase("Healthcare")) ||
            ((q.contains("loan") || q.contains("business")) && s.getCategory().equalsIgnoreCase("Business & Entrepreneurship"))
        ).findFirst();

        String replyText;
        List<Scheme> suggestedSchemes = new ArrayList<>();

        if (q.contains("hello") || q.contains("hi") || q.contains("namaste")) {
            replyText = "hi".equalsIgnoreCase(lang)
                ? "नमस्ते! मैं जन सहायक AI हूँ। मैं आपको सरकारी योजनाओं की जानकारी, पात्रता जाँच और शिकायत दर्ज करने में मदद कर सकता हूँ।"
                : "Hello! I am Jan Sahayak AI. I can assist you with discovering government schemes, checking eligibility criteria, step-by-step application guidance, and tracking grievances.";
        } else if (q.contains("grievance") || q.contains("complaint") || q.contains("shikayat")) {
            replyText = "hi".equalsIgnoreCase(lang)
                ? "आप पोर्टल के 'Grievance Portal' अनुभाग में जाकर अपनी शिकायत दर्ज कर सकते हैं। शिकायत दर्ज करने के बाद आपको एक टिकट आईडी (जैसे GRV-2026-8941) मिलेगी।"
                : "You can submit a grievance or track your existing complaint by visiting the 'Grievances' section on the portal. Every registered complaint generates a unique Ticket ID (e.g. GRV-2026-8941).";
        } else if (matched.isPresent()) {
            Scheme s = matched.get();
            suggestedSchemes.add(s);
            replyText = "hi".equalsIgnoreCase(lang)
                ? "यहाँ **" + s.getTitle() + "** की जानकारी दी गई है:\n\n• **लाभ:** " + s.getBenefitAmount() + "\n• **विवरण:** " + s.getDescription() + "\n• **पात्रता:** " + s.getEligibilityExplanation()
                : "Here are the details for **" + s.getTitle() + "**:\n\n• **Benefits:** " + s.getBenefitAmount() + "\n• **Overview:** " + s.getDescription() + "\n• **Eligibility:** " + s.getEligibilityExplanation();
        } else {
            suggestedSchemes = allSchemes.size() > 3 ? allSchemes.subList(0, 3) : allSchemes;
            replyText = "hi".equalsIgnoreCase(lang)
                ? "यहाँ कुछ प्रमुख सरकारी योजनाएँ दी गई हैं। अपनी पात्रता जाँचने के लिए AI Recommender का उपयोग करें।"
                : "Here are some popular government schemes that match citizen inquiries. You can also run our AI Scheme Recommendation Engine to get customized matches!";
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("reply", replyText);
        response.put("suggestedSchemes", suggestedSchemes);
        response.put("timestamp", LocalDateTime.now().toString());

        return ResponseEntity.ok(response);
    }
}
