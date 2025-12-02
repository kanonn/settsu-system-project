package com.example.refinebackend.controller;

import com.example.refinebackend.model.User;
import com.example.refinebackend.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletResponse;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // 获取用户列表（支持分页和排序）
    @GetMapping
    public ResponseEntity<List<User>> getAll(
            @RequestParam(defaultValue = "0") int _start,
            @RequestParam(defaultValue = "10") int _end,
            @RequestParam(required = false) String _sort,
            @RequestParam(required = false) String _order,
            HttpServletResponse response) {
        
        int page = _start / (_end - _start);
        int size = _end - _start;
        
        List<User> users = userService.findAll(page, size, _sort, _order);
        long total = userService.count();
        
        // 设置Refine需要的响应头
        response.setHeader("X-Total-Count", String.valueOf(total));
        response.setHeader("Access-Control-Expose-Headers", "X-Total-Count");
        
        return ResponseEntity.ok(users);
    }

    // 根据ID获取用户
    @GetMapping("/{id}")
    public ResponseEntity<User> getById(@PathVariable Long id) {
        Optional<User> user = userService.findById(id);
        return user.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 创建用户
    @PostMapping
    public ResponseEntity<User> create(@RequestBody User user) {
        User created = userService.create(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // 更新用户
    @PutMapping("/{id}")
    public ResponseEntity<User> update(@PathVariable Long id, @RequestBody User user) {
        Optional<User> updated = userService.update(id, user);
        return updated.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 删除用户
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> delete(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        if (userService.delete(id)) {
            response.put("success", true);
            response.put("message", "删除成功");
            return ResponseEntity.ok(response);
        } else {
            response.put("success", false);
            response.put("message", "用户不存在");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    // 批量删除用户
    @PostMapping("/delete-many")
    public ResponseEntity<Map<String, Object>> deleteMany(@RequestBody Map<String, List<Long>> request) {
        List<Long> ids = request.get("ids");
        Map<String, Object> response = new HashMap<>();
        
        if (ids == null || ids.isEmpty()) {
            response.put("success", false);
            response.put("message", "请提供要删除的ID列表");
            return ResponseEntity.badRequest().body(response);
        }
        
        int deleted = userService.deleteMany(ids);
        response.put("success", true);
        response.put("deleted", deleted);
        response.put("message", "成功删除 " + deleted + " 条记录");
        return ResponseEntity.ok(response);
    }
}
