import axios from 'axios';

// Spring Boot 백엔드 서버와 통신하기 위한 기본 설정 객체 생성
const api = axios.create({
  baseURL: 'http://localhost:8080', // 백엔드 기본 주소
  headers: {
    "Content-Type": "application/x-www-form-urlencoded" //JSON 타입이 아닌 form 타입으로 전달
  },
  withCredentials: true, // Spring Security 세션(쿠키) 방식 로그인 시 필수 옵션
});

export default api;