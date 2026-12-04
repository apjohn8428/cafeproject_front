import React, { useState } from 'react';
import api from '../api/axiosInstance';
import './Header.css';

function Header({ isLoggedIn, setIsLoggedIn, user, setUser, onGoHome }) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const params = new URLSearchParams();
      params.append('username', username);
      params.append('password', password);

      await api.post('/api/auth/login', params);

      alert('궤도 진입 성공! 환영합니다.');
      setIsLoggedIn(true);
      setUser(username);

      setUsername('');
      setPassword('');
      setShowLoginModal(false);
    } catch (error) {
      console.error('로그인 에러:', error);
      alert('로그인에 실패했습니다. 아이디와 비밀번호를 확인해주세요.');
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/api/auth/logout');

      alert('성공적으로 로그아웃 되었습니다.');
      setIsLoggedIn(false);
      setUser(null);
    } catch (error) {
      console.error('로그아웃 에러:', error);
      alert('로그아웃 처리 중 오류가 발생했습니다.');
    }
  };

  // 로고 클릭 시 홈 이동 및 상태 초기화
  const handleLogoClick = (e) => {
    e.preventDefault();
    if (onGoHome) {
      onGoHome();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="space-header">
      {/* 로고 영역 클릭 시 홈페이지 최상단으로 이동 */}
      <a
        href="/"
        className="logo-area logo-link"
        onClick={handleLogoClick}
        title="안될과학 팬카페 홈으로 이동"
      >
        <span className="rocket-icon">🚀</span>
        <h1>
          안될과학 <span className="sub-logo">궤도 팬카페</span>
        </h1>
      </a>

      <nav className="nav-menu">
        <ul>
          <li><a href="#board">자유 탐사 게시판</a></li>
          <li><a href="#video">최신 과학 영상</a></li>
        </ul>

        <div className="auth-buttons">
          {isLoggedIn ? (
            <div className="user-info">
              <span className="welcome-text">👨‍🚀 {user} 대원님</span>
              <button className="btn-space btn-logout" onClick={handleLogout}>
                로그아웃
              </button>
            </div>
          ) : (
            <button className="btn-space btn-login" onClick={() => setShowLoginModal(true)}>
              탐사선 탑승 (로그인)
            </button>
          )}
        </div>
      </nav>

      {showLoginModal && (
        <div className="modal-backdrop">
          <div className="login-modal">
            <h2>대원 인증 (로그인)</h2>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="아이디 입력"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="비밀번호 입력"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="btn-space btn-submit">로그인</button>
                <button
                  type="button"
                  className="btn-space btn-cancel"
                  onClick={() => setShowLoginModal(false)}
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;