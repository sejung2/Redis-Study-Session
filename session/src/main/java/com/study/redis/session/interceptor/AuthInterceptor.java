package com.study.redis.session.interceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.PrintWriter;

@Component
public class AuthInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        HttpSession session = request.getSession(false); // 기존 세션이 없으면 null 반환

        if (session == null || session.getAttribute("username") == null) {
            // 로그인하지 않은 경우
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED); // 401 Unauthorized
            // 응답
            try {
                response.setContentType("application/json");
                response.setCharacterEncoding("UTF-8");
                String jsonResponse = "{\"status\":401,\"message\":\"인증이 필요합니다.\"}";
                PrintWriter writer = response.getWriter();
                writer.write(jsonResponse);
            } catch (Exception e) {
                e.printStackTrace();
            }
            return false;
        }
        return true; // 로그인한 경우 요청을 계속 진행
    }
}
