package com.jansahayak.backend.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @GetMapping
    public List<Map<String, String>> getUsers() {

        List<Map<String, String>> users = new ArrayList<>();

        Map<String, String> user = new HashMap<>();
        user.put("id", "USR-001");
        user.put("name", "Ankit");
        user.put("email", "ankit@example.com");

        users.add(user);

        return users;
    }
}