import React from 'react';
import './Home.css';

function Home({ onNavigateBoard }) {
  return (
    <div className="home-container">
      {/* 메인 히어로 배너 */}
      <section className="home-hero">
        <span className="home-badge">UNREAL SCIENCE FAN STATION</span>
        <h2 className="home-title">"과학이 안 될 이유는 없다!"</h2>
        <p className="home-description">
          우주, 물리, 생물, 미래 기술까지 복잡한 과학 이야기를 쉽고 유쾌하게 풀어내는{' '}
          <strong>안될과학</strong> 팬들을 위한 우주 테마 커뮤니티입니다.
        </p>

        {/* 게시판 페이지로 전환하는 버튼 */}
        <div className="home-actions">
          <button
            type="button"
            className="home-btn-primary"
            onClick={onNavigateBoard}
          >
            자유 탐사 게시판 입장하기
          </button>
          <a
            href="https://www.youtube.com/@Unrealscience"
            target="_blank"
            rel="noopener noreferrer"
            className="home-btn-secondary"
          >
            안될과학 공식 채널 보기
          </a>
        </div>
      </section>

      {/* 안될과학 채널 간단 소개 */}
      <section className="home-intro">
        <h3>안될과학 채널 소개</h3>
        <p>
          <strong>안될과학</strong>은 궤도를 비롯한 현직 과학자 및 과학 커뮤니케이터들이
          일상 속 호기심과 최신 과학 이슈를 깊이 있으면서도 친근하게 나누는 채널입니다.
        </p>
        <p>
          이 팬카페에서는 영상 속 과학 원리에 대한 토론, 우주 탐사 소식 공유,
          그리고 대원들끼리 나누는 자유로운 과학 이야기를 이어갈 수 있습니다.
        </p>
      </section>

      {/* 주요 탐사 분야 카드 */}
      <section className="home-topics">
        <article className="topic-card">
          <span className="topic-icon">🪐</span>
          <h4>우주 & 천문학</h4>
          <p>행성 탐사, 별의 진화, 망원경 관측 등 광활한 우주 이야기를 나눕니다.</p>
        </article>

        <article className="topic-card">
          <span className="topic-icon">⚛️</span>
          <h4>물리 & 미래 과학</h4>
          <p>양자역학, 인공지능, 에너지 기술 등 핵심 원리를 함께 살펴봅니다.</p>
        </article>

        <article className="topic-card">
          <span className="topic-icon">🧪</span>
          <h4>생명 & 일상 과학</h4>
          <p>우리 몸과 자연, 일상 속 사소한 질문들을 과학적으로 풀어냅니다.</p>
        </article>
      </section>
    </div>
  );
}

export default Home;