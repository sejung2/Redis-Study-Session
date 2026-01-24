package com.study.redis.session.service;

import com.study.redis.session.dto.LoginDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String USERNAME = "test";
    private static final String PASSWORD = "1234";

    private final RedisTemplate<?, ?> redisTemplate;

    public void login(LoginDTO loginDTO) {
        if (!USERNAME.equals(loginDTO.getUsername()) || !PASSWORD.equals(loginDTO.getPassword())) {
            throw new IllegalArgumentException("유효하지 않은 사용자 이름 또는 비밀번호입니다.");
        }

        // 로그인 성공 시 Redis에 세션 정보 저장 (예: 사용자 이름)
    }
}
