// src/App.js
import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Board from './components/Board';
import Footer from './components/Footer';
import './App.css';

function App() {
  // 로그인 상태 및 사용자 정보 관리
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // 현재 활성화된 화면 상태 ('home' | 'board') -> 홈페이지와 게시판을 분리 렌더링
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="universe-container">
      {/* 우주 배경 별빛 레이어 */}
      <div className="stars"></div>

      {/* 상단 헤더: 페이지 전환(setActivePage)과 로그인/로그아웃 담당 */}
      <Header
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        user={user}
        setUser={setUser}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* 메인 영역: activePage 값에 따라 Home 또는 Board만 단독 출력 */}
      <main className="main-content">
        {activePage === 'home' ? (
          <Home onNavigateBoard={() => setActivePage('board')} />
        ) : (
          <Board isLoggedIn={isLoggedIn} user={user} />
        )}
      </main>

      {/* 하단 푸터 */}
      <Footer />
    </div>
  );
}

export default App;