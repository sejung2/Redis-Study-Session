import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    if (err.response) {
      if (err.response.status === 401) {
        console.warn("세션이 만료되었거나 로그인이 필요합니다.");
      }

      if (err.response.status === 400) {
        console.warn("잘못된 요청입니다.");
      }
    } else {
      console.error("네트워크 오류가 발생했습니다.");
    }
    return Promise.reject(err);
  },
);

export default api;
