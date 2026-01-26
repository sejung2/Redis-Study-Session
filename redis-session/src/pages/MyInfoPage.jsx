import api from "../axiosInterceptor";

const MyInfoPage = ({ user, onLogout }) => {
  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      alert("로그아웃 되었습니다.");
      onLogout();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        border: "2px solid green",
        padding: "20px",
        display: "inline-block",
        borderRadius: "10px",
      }}
    >
      <h2>환영합니다, {user}님!</h2>
      <p>세션 인증이 완료되었습니다.</p>
      <button
        onClick={handleLogout}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          background: "#ff4444",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        로그아웃
      </button>
    </div>
  );
};

export default MyInfoPage;
