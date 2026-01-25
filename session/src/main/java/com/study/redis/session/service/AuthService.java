package com.study.redis.session.service;

import com.study.redis.session.dto.LoginDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String USERNAME = "test";
    private static final String PASSWORD = "1234";

    public void login(LoginDTO loginDTO) {
        if (!USERNAME.equals(loginDTO.getUsername()) || !PASSWORD.equals(loginDTO.getPassword())) {
            throw new IllegalArgumentException("유효하지 않은 사용자 이름 또는 비밀번호입니다.");
        }
    }
}
