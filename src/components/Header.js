import React, { useState } from 'react';
import api from '../api/axiosInstance';
import './Header.css';

function Header({
  isLoggedIn,
  setIsLoggedIn,
  user,
  setUser,
  activePage,
  setActivePage,
}) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // 로그인 요청 (Spring Boot formLogin 형식: URLSearchParams)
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

  // 로그아웃 요청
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

  // 1. 좌측 로고 클릭 -> 홈페이지('home')로 이동 및 최상단 스크롤
  const handleLogoClick = (e) => {
    e.preventDefault();
    if (typeof setActivePage === 'function') {
      setActivePage('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 2. 우측 '자유 탐사 게시판' 클릭 -> 게시판('board')으로 이동 및 최상단 스크롤
  const handleBoardNavClick = (e) => {
    e.preventDefault();
    if (typeof setActivePage === 'function') {
      setActivePage('board');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="space-header">
      {/* 좌측 로고 영역 */}
      <a
        href="#home"
        className="logo-area logo-link"
        onClick={handleLogoClick}
        title="안될과학 팬카페 홈으로 이동"
      >
        <span className="rocket-icon">🚀</span>
        <h1>
          안될과학 <span className="sub-logo">궤도 팬카페</span>
        </h1>
      </a>

      {/* 우측 네비게이션 및 로그인/로그아웃 영역 */}
      <nav className="nav-menu">
        <ul>
          <li>
            <button
              type="button"
              className={`nav-link-btn ${activePage === 'home' ? 'active' : ''}`}
              onClick={handleLogoClick}
            >
              홈
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`nav-link-btn ${activePage === 'board' ? 'active' : ''}`}
              onClick={handleBoardNavClick}
            >
              자유 탐사 게시판
            </button>
          </li>
        </ul>

        <div className="auth-buttons">
          {isLoggedIn ? (
            <div className="user-info">
              <span className="welcome-text">👨‍🚀 {user} 대원님</span>
              <button type="button" className="btn-space btn-logout" onClick={handleLogout}>
                로그아웃
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                className="btn-space btn-login"
                onClick={() => setShowLoginModal(true)}
              >
                탐사선 탑승 (로그인)
              </button>
              <button
                type="button"
                className="btn-space"
                onClick={() => setActivePage('signup')}
              >
                회원가입
              </button>
            </>
          )}
        </div>

        
      </nav>

      {/* 로그인 모달 */}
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
                <button type="submit" className="btn-space btn-submit">
                  로그인
                </button>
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