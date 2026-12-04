import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="space-footer">
      <div className="footer-content">
        <p className="footer-title">🌌 안될과학 비공식 팬 커뮤니티 - Unreal Science Fan Cafe</p>
        <p className="footer-desc">
          과학이 일상이 되는 그날까지! 본 페이지는 팬심으로 제작된 공간입니다.
        </p>
        <p className="copyright">
          © {new Date().getFullYear()} Unreal Science Fan Community. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;