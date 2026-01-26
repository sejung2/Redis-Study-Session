import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import MyInfoPage from "./pages/MyInfoPage";
import api from "./axiosInterceptor";

const MainPage = ({ onFetchInfo, onLogout }) => (
  <div
    style={{
      border: "2px solid #007bff",
      padding: "20px",
      borderRadius: "10px",
      display: "inline-block",
    }}
  >
    <h2>안녕하세요!</h2>
    <p>로그인에 성공했습니다.</p>
    <p>아래 버튼을 눌러 정보를 확인하세요.</p>

    <button
      onClick={onFetchInfo}
      style={{
        padding: "10px 20px",
        marginRight: "10px",
        background: "#28a745",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      내 정보 보기
    </button>

    <button
      onClick={onLogout}
      style={{
        padding: "10px 20px",
        background: "#6c757d",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      로그아웃
    </button>
  </div>
);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const fetchMyInfo = async () => {
    try {
      const res = await api.get("/my");
      if (res.data.status === 200) {
        setUser(res.data.username);
      }
    } catch {
      alert("정보를 가져오는데 실패했습니다.");
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (e) {
      console.error(e);
    }
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Redis 세션 로그인 (Manual Ver)</h1>
      <br />

      {!isLoggedIn ? (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      ) : !user ? (
        <MainPage onFetchInfo={fetchMyInfo} onLogout={handleLogout} />
      ) : (
        <MyInfoPage user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
