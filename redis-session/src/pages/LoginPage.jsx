import { useState } from "react";
import api from "../axiosInterceptor";

const LoginPage = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("test");
  const [password, setPassword] = useState("1234");

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        username,
        password,
      });

      if (res.data.status === 200) {
        alert(res.data.message);
        onLoginSuccess();
      }
    } catch (error) {
      const msg = error.response?.data?.message || "로그인 실패";
      alert(msg);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "30px",
        display: "inline-block",
        borderRadius: "10px",
      }}
    >
      <h3>로그인이 필요합니다</h3>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="아이디"
        style={{ marginBottom: "10px", padding: "5px" }}
      />
      <br />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="비밀번호"
        style={{ marginBottom: "10px", padding: "5px" }}
      />
      <br />
      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "10px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        로그인
      </button>
    </div>
  );
};

export default LoginPage;
