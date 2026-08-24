package com.jansahayak.controller;

import com.jansahayak.dto.RecommendationRequest;
import com.jansahayak.entity.Scheme;
import com.jansahayak.repository.SchemeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/schemes")
@CrossOrigin(origins = "*")
public class SchemeController {

    @Autowired
    private SchemeRepository schemeRepository;

    @GetMapping
    public ResponseEntity<?> getAllSchemes(@RequestParam(required = false) String category,
                                          @RequestParam(required = false) String search) {
        List<Scheme> list;
        if (category != null && !category.equalsIgnoreCase("All")) {
            list = schemeRepository.findByCategoryIgnoreCase(category);
        } else if (search != null && !search.isEmpty()) {
            list = schemeRepository.findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(search, search);
        } else {
            list = schemeRepository.findAll();
        }

        Map<String, Object> res = new HashMap<>();
        res.put("success", true);
        res.put("count", list.size());
        res.put("schemes", list);

        return ResponseEntity.ok(res);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getSchemeById(@PathVariable String id) {
        Optional<Scheme> schemeOpt = schemeRepository.findById(id);
        if (schemeOpt.isEmpty()) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "Scheme not found");
            return ResponseEntity.status(404).body(err);
        }

        Map<String, Object> res = new HashMap<>();
        res.put("success", true);
        res.put("scheme", schemeOpt.get());

        return ResponseEntity.ok(res);
    }

    @PostMapping("/recommend")
    public ResponseEntity<?> recommendSchemes(@RequestBody RecommendationRequest request) {
        List<Scheme> allSchemes = schemeRepository.findAll();
        List<Map<String, Object>> recommendations = new ArrayList<>();

        for (Scheme scheme : allSchemes) {
            int score = 50;
            List<String> reasons = new ArrayList<>();
            boolean ineligible = false;

            // Age evaluation
            int age = request.getAge();
            if (scheme.getMinAge() != null && scheme.getMaxAge() != null) {
                if (age < scheme.getMinAge() || age > scheme.getMaxAge()) {
                    ineligible = true;
                    reasons.add("Age (" + age + ") is outside required range (" + scheme.getMinAge() + "-" + scheme.getMaxAge() + " years).");
                } else {
                    score += 15;
                    reasons.add("Age matches criteria (" + scheme.getMinAge() + "-" + scheme.getMaxAge() + " years).");
                }
            }

            // Gender evaluation
            if (scheme.getGender() != null && !scheme.getGender().equalsIgnoreCase("All")) {
                if (scheme.getGender().equalsIgnoreCase(request.getGender())) {
                    score += 20;
                    reasons.add("Gender requirement (" + scheme.getGender() + ") met.");
                } else {
                    ineligible = true;
                    reasons.add("Scheme is exclusively for " + scheme.getGender() + " applicants.");
                }
            } else {
                score += 10;
            }

            // Income evaluation
            if (request.getIncomeCategory() != null) {
                if ("All".equalsIgnoreCase(scheme.getMaxIncomeCategory())) {
                    score += 15;
                    reasons.add("No income restriction for this scheme.");
                } else if ("Low".equalsIgnoreCase(request.getIncomeCategory())) {
                    score += 25;
                    reasons.add("Qualifies under Low Income Category.");
                } else {
                    score -= 15;
                }
            }

            int finalScore = ineligible ? Math.min(score, 35) : Math.min(Math.max(score, 60), 98);
            if (finalScore >= 80) {
                reasons.add(0, "🌟 High Priority Match: Strong alignment with citizen demographic profile.");
            }

            Map<String, Object> map = new HashMap<>();
            map.put("id", scheme.getId());
            map.put("title", scheme.getTitle());
            map.put("category", scheme.getCategory());
            map.put("benefitAmount", scheme.getBenefitAmount());
            map.put("description", scheme.getDescription());
            map.put("officialLink", scheme.getOfficialLink());
            map.put("documentsRequired", scheme.getDocumentsRequired());
            map.put("matchScore", finalScore);
            map.put("isEligible", !ineligible);
            map.put("reasons", reasons);

            recommendations.add(map);
        }

        // Sort by match score descending
        recommendations.sort((a, b) -> (Integer) b.get("matchScore") - (Integer) a.get("matchScore"));

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("profile", request);
        response.put("totalEvaluated", recommendations.size());
        response.put("recommendations", recommendations);

        return ResponseEntity.ok(response);
    }
}
