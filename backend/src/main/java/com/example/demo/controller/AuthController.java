package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    // 固定的测试用户
    private static final String TEST_USERNAME = "Admin";
    private static final String TEST_PASSWORD = "Admin";

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginRequest) {
        String username = loginRequest.get("username");
        String password = loginRequest.get("password");

        if (TEST_USERNAME.equals(username) && TEST_PASSWORD.equals(password)) {
            Map<String, Object> response = new HashMap<>();
            response.put("token", UUID.randomUUID().toString());
            
            Map<String, Object> user = new HashMap<>();
            user.put("id", 1);
            user.put("username", username);
            user.put("email", "admin@example.com");
            user.put("role", "admin");
            response.put("user", user);
            
            return ResponseEntity.ok(response);
        }

        Map<String, String> error = new HashMap<>();
        error.put("message", "用户名或密码错误");
        return ResponseEntity.status(401).body(error);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "退出成功");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestHeader(value = "Authorization", required = false) String token) {
        if (token != null && token.startsWith("Bearer ")) {
            Map<String, Object> user = new HashMap<>();
            user.put("id", 1);
            user.put("username", "Admin");
            user.put("email", "admin@example.com");
            user.put("role", "admin");
            return ResponseEntity.ok(user);
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("message", "未授权");
        return ResponseEntity.status(401).body(error);
    }
}
