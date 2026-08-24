package com.jansahayak.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jansahayak.dto.LoginRequest;
import com.jansahayak.entity.User;
import com.jansahayak.repository.UserRepository;
import com.jansahayak.security.JwtTokenProvider;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());

        if (userOpt.isEmpty() || !userOpt.get().getPassword().equals(request.getPassword())) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "Invalid email or password.");
            return ResponseEntity.status(401).body(err);
        }

        User user = userOpt.get();
        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getRole(), user.getFullName(), user.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Login successful");
        response.put("token", token);
        response.put("user", user);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User newUser) {
        if (userRepository.existsByEmail(newUser.getEmail())) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "User with this email already exists.");
            return ResponseEntity.badRequest().body(err);
        }

        if (newUser.getId() == null || newUser.getId().isEmpty()) {
            newUser.setId("usr_" + System.currentTimeMillis());
        }

        User savedUser = userRepository.save(newUser);
        String token = jwtTokenProvider.generateToken(savedUser.getEmail(), savedUser.getRole(), savedUser.getFullName(), savedUser.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "User registered successfully!");
        response.put("token", token);
        response.put("user", savedUser);

        return ResponseEntity.status(201).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "No Authorization token provided.");
            return ResponseEntity.status(401).body(err);
        }

        String token = authHeader.substring(7);
        if (!jwtTokenProvider.validateToken(token)) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "Invalid or expired token.");
            return ResponseEntity.status(401).body(err);
        }

        String email = jwtTokenProvider.getEmailFromToken(token);
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            Map<String, Object> err = new HashMap<>();
            err.put("success", false);
            err.put("message", "User not found.");
            return ResponseEntity.status(404).body(err);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", userOpt.get());

        return ResponseEntity.ok(response);
    }
}
