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

  // 현재 활성 화면 ('home' | 'board')
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="universe-container">
      {/* 별빛 배경 레이어 */}
      <div className="stars"></div>

      {/* Header에 activePage와 setActivePage를 반드시 전달해야 클릭 시 화면이 전환됨 */}
      <Header
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        user={user}
        setUser={setUser}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        {activePage === 'home' ? (
          <Home onNavigateBoard={() => setActivePage('board')} />
        ) : (
          <Board isLoggedIn={isLoggedIn} user={user} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;