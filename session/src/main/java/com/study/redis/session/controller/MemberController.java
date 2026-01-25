package com.study.redis.session.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.Map;

@Controller
@RequestMapping("/api/my")
public class MemberController {

    @GetMapping
    public ResponseEntity<?> getMyName(HttpSession session) {
        session.getAttribute("username");
        String username = (String) session.getAttribute("username");
        return ResponseEntity.ok(Map.of(
                "status", 200,
                "username", username
        ));
    }
}
