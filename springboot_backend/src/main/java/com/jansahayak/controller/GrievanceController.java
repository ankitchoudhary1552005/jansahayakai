package com.jansahayak.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.jansahayak.entity.Grievance;
import com.jansahayak.repository.GrievanceRepository;

@RestController
@RequestMapping("/api/grievances")
@CrossOrigin(origins = "*")
public class GrievanceController {

    @Autowired
    private GrievanceRepository grievanceRepository;

    @PostMapping
    public ResponseEntity<?> submitGrievance(@RequestBody Grievance grievance) {
        String ticketId = "GRV-2026-" + (1000 + new Random().nextInt(9000));
        grievance.setId(ticketId);
        if (grievance.getStatus() == null || grievance.getStatus().isEmpty()) {
            grievance.setStatus("Submitted");
        }
        grievance.setCreatedAt(LocalDateTime.now());
        grievance.setUpdatedAt(LocalDateTime.now());

        Grievance saved = grievanceRepository.save(grievance);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Grievance submitted successfully!");
        response.put("ticketId", ticketId);
        response.put("grievance", saved);

        return ResponseEntity.status(201).body(response);
    }

    @GetMapping
    public ResponseEntity<?> getGrievances(@RequestParam(required = false) String status,
                                          @RequestParam(required = false) String district) {
        List<Grievance> list;
        if (status != null && !status.isEmpty()) {
            list = grievanceRepository.findByStatusIgnoreCase(status);
        } else if (district != null && !district.isEmpty()) {
            list = grievanceRepository.findByDistrictIgnoreCase(district);
        } else {
            list = grievanceRepository.findAll();
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("count", list.size());
        response.put("grievances", list);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getGrievanceById(@PathVariable String id) {
        Optional<Grievance> opt = grievanceRepository.findById(id);
        if (opt.isEmpty()) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "Grievance ticket not found");
            return ResponseEntity.status(404).body(err);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("grievance", opt.get());

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateGrievanceStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        Optional<Grievance> opt = grievanceRepository.findById(id);
        if (opt.isEmpty()) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "Grievance ticket not found");
            return ResponseEntity.status(404).body(err);
        }

        Grievance grievance = opt.get();
        String status = body.get("status");
        String note = body.get("responseNote");

        if (status != null) {
            grievance.setStatus(status);
        }
        if (note != null) {
            grievance.setOfficerResponse(note);
        }
        grievance.setOfficerUpdatedBy("Rajesh Kumar (Nodal Officer)");
        grievance.setUpdatedAt(LocalDateTime.now());

        Grievance updated = grievanceRepository.save(grievance);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Grievance updated successfully");
        response.put("grievance", updated);

        return ResponseEntity.ok(response);
    }
}
