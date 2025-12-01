package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // 获取用户列表
    @GetMapping
    public ResponseEntity<?> getUsers(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String search) {
        
        Map<String, Object> result = userService.getUsers(page, pageSize, search);
        return ResponseEntity.ok(result);
    }

    // 获取单个用户
    @GetMapping("/{id}")
    public ResponseEntity<?> getUser(@PathVariable Long id) {
        User user = userService.getUser(id);
        if (user != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("data", user);
            return ResponseEntity.ok(response);
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("message", "用户不存在");
        return ResponseEntity.status(404).body(error);
    }

    // 创建用户
    @PostMapping
    public ResponseEntity<?> createUser(@RequestBody User user) {
        User createdUser = userService.createUser(user);
        Map<String, Object> response = new HashMap<>();
        response.put("data", createdUser);
        response.put("message", "创建成功");
        return ResponseEntity.ok(response);
    }

    // 更新用户
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody User user) {
        User updatedUser = userService.updateUser(id, user);
        if (updatedUser != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("data", updatedUser);
            response.put("message", "更新成功");
            return ResponseEntity.ok(response);
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("message", "用户不存在");
        return ResponseEntity.status(404).body(error);
    }

    // 删除单个用户
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        boolean deleted = userService.deleteUser(id);
        if (deleted) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "删除成功");
            return ResponseEntity.ok(response);
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("message", "用户不存在");
        return ResponseEntity.status(404).body(error);
    }

    // 批量删除用户
    @PostMapping("/batch-delete")
    public ResponseEntity<?> batchDelete(@RequestBody Map<String, List<Long>> request) {
        List<Long> ids = request.get("ids");
        if (ids == null || ids.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "请提供要删除的用户ID");
            return ResponseEntity.badRequest().body(error);
        }
        
        int deletedCount = userService.deleteUsers(ids);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "成功删除 " + deletedCount + " 条记录");
        response.put("deletedCount", deletedCount);
        return ResponseEntity.ok(response);
    }

    // 获取统计数据
    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        return ResponseEntity.ok(userService.getStats());
    }
}
