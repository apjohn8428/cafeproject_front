import React, { useState } from 'react';
import api from '../api/axiosInstance';
import './Signup.css';

function Signup({ onSignupSuccess, onGoHome }) {
  // 회원가입에 필요한 아이디, 비밀번호 상태
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  // 요청 처리 중 중복 제출 방지 및 에러 메시지 상태
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // 회원가입 폼 제출 핸들러 (JSON 전송 방식으로 수정)
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // 비밀번호 확인 불일치 검증
    if (password !== passwordConfirm) {
      setErrorMsg('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    try {
      setSubmitting(true);

      // 백엔드 @RequestBody Member member 에 맞춰 JSON 형태로 전송
      await api.post(
        '/api/auth/signup',
        {
          username: username,
          password: password,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      alert('대원 등록이 완료되었습니다! 로그인 후 탐사선에 탑승해 주세요.');

      // 입력값 초기화
      setUsername('');
      setPassword('');
      setPasswordConfirm('');

      // 가입 완료 후 홈으로 이동
      if (typeof onSignupSuccess === 'function') {
        onSignupSuccess();
      }
    } catch (error) {
      console.error('회원가입 실패:', error.response?.status, error.response?.data || error.message);

      if (error.response?.data && typeof error.response.data === 'string') {
        setErrorMsg(error.response.data);
      } else if (error.response?.data?.message) {
        setErrorMsg(error.response.data.message);
      } else {
        setErrorMsg('회원가입에 실패했습니다. 아이디 중복 여부나 서버 로그를 확인해주세요.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="signup-page">
      <div className="signup-card">
        <span className="signup-badge">CREW REGISTRATION</span>
        <h2 className="signup-title">안될과학 대원 회원가입</h2>
        <p className="signup-subtitle">
          아이디와 비밀번호만 입력하면 우주 탐사 커뮤니티 대원으로 등록됩니다.
        </p>

        <form className="signup-form" onSubmit={handleSignupSubmit}>
          <div className="signup-field">
            <label htmlFor="signup-username">아이디</label>
            <input
              id="signup-username"
              type="text"
              className="signup-input"
              placeholder="사용할 아이디를 입력하세요"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="signup-field">
            <label htmlFor="signup-password">비밀번호</label>
            <input
              id="signup-password"
              type="password"
              className="signup-input"
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="signup-field">
            <label htmlFor="signup-password-confirm">비밀번호 확인</label>
            <input
              id="signup-password-confirm"
              type="password"
              className="signup-input"
              placeholder="비밀번호를 다시 입력하세요"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              required
            />
          </div>

          {errorMsg && <p className="signup-error">{errorMsg}</p>}

          <div className="signup-actions">
            <button
              type="submit"
              className="signup-btn-primary"
              disabled={submitting}
            >
              {submitting ? '등록 중...' : '회원가입 완료'}
            </button>

            <button
              type="button"
              className="signup-btn-secondary"
              onClick={onGoHome}
            >
              홈으로 돌아가기
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Signup;