import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Board from './components/Board';
import Signup from './components/Signup';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // 'home' | 'board' | 'signup' 중 하나만 단독으로 렌더링
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="universe-container">
      <div className="stars"></div>

      <Header
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        user={user}
        setUser={setUser}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        {activePage === 'home' && (
          <Home onNavigateBoard={() => setActivePage('board')} />
        )}

        {activePage === 'board' && (
          <Board isLoggedIn={isLoggedIn} user={user} />
        )}

        {activePage === 'signup' && (
          <Signup
            onSignupSuccess={() => setActivePage('home')}
            onGoHome={() => setActivePage('home')}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;