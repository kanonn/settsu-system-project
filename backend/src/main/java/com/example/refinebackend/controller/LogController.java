package com.example.refinebackend.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/log")
@CrossOrigin(origins = "*")
public class LogController {

    private static final Logger logger = LoggerFactory.getLogger(LogController.class);
    private static final DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    @PostMapping("/button")
    public ResponseEntity<Map<String, Object>> logButtonClick(@RequestBody Map<String, String> request) {
        String buttonName = request.get("buttonName");
        String timestamp = LocalDateTime.now().format(formatter);
        
        // コンソールにログ出力
        logger.info("========================================");
        logger.info("【ボタン押下】{} が押下されました", buttonName);
        logger.info("【日時】{}", timestamp);
        logger.info("========================================");
        
        // レスポンス作成
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", buttonName + "が押下されました");
        response.put("timestamp", timestamp);
        
        return ResponseEntity.ok(response);
    }
}
