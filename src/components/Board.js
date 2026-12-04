import React, { useState, useEffect } from 'react';
import api from '../api/axiosInstance';
import './Board.css';

function Board({ isLoggedIn, user }) {
  // 백엔드 /api/board 전체 게시글 목록 상태
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 새 게시글 작성 폼 상태 (Board 엔티티의 title, content)
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // 특정 id 게시글 상세 조회(GET /api/board/{id}) 상태
  const [selectedPost, setSelectedPost] = useState(null);

  // 게시글 수정(PUT /api/board/{id}) 상태
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  // writer(Member 객체 또는 문자열)에서 화면 표시 이름 추출
  const getWriterName = (writer) => {
    if (!writer) return '익명 대원';
    if (typeof writer === 'string') return writer;
    return writer.username || writer.name || writer.userId || writer.id || '익명 대원';
  };

  // 1. 전체 게시글 조회 (GET /api/board)
  const fetchBoards = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/board');
      setBoards(Array.isArray(response.data) ? response.data : []);
      setError(null);
    } catch (err) {
      console.error('게시판 목록 조회 실패:', err);
      setError('게시판 목록을 불러오지 못했습니다. 백엔드 서버를 확인해주세요.');
    } finally {
      setLoading(false);
    }
  };

  // 컴포넌트 마운트 시 전체 게시글 조회
  useEffect(() => {
    fetchBoards();
  }, []);

  // 2. 특정 id 게시글 조회 (GET /api/board/{id})
  const handleSelectPost = async (id) => {
    try {
      const response = await api.get(`/api/board/${id}`);
      setSelectedPost(response.data);
    } catch (err) {
      console.error('게시글 상세 조회 실패:', err);
      alert('게시글 상세 정보를 불러오지 못했습니다.');
    }
  };

  // 3. 글쓰기 요청 (POST /api/board)
  const handleCreateSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert('게시글을 작성하려면 먼저 로그인해주세요.');
      return;
    }

    try {
      await api.post(
        '/api/board',
        {
          title: title,
          content: content,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      setTitle('');
      setContent('');
      alert('게시글이 등록되었습니다.');
      fetchBoards();
    } catch (err) {
      console.error('게시글 등록 실패:', err.response?.status, err.response?.data || err.message);
      alert('게시글 등록에 실패했습니다. 로그인 상태를 확인해주세요.');
    }
  };

  // 글 수정 모드 시작
  const startEdit = (post) => {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
  };

  // 글 수정 모드 취소
  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditContent('');
  };

  // 4. 글 수정 요청 (PUT /api/board/{id})
  const handleUpdateSubmit = async (e, id) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert('게시글을 수정하려면 먼저 로그인해주세요.');
      return;
    }

    try {
      const response = await api.put(
        `/api/board/${id}`,
        {
          title: editTitle,
          content: editContent,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      alert('게시글이 수정되었습니다.');
      setEditingId(null);
      setEditTitle('');
      setEditContent('');

      if (selectedPost && selectedPost.id === id) {
        setSelectedPost(response.data);
      }

      fetchBoards();
    } catch (err) {
      console.error('게시글 수정 실패:', err.response?.status, err.response?.data || err.message);
      alert('게시글 수정에 실패했습니다. 로그인 상태나 권한을 확인해주세요.');
    }
  };

  // 5. 글 삭제 요청 (DELETE /api/board/{id})
  const handleDelete = async (id) => {
    if (!isLoggedIn) {
      alert('게시글을 삭제하려면 먼저 로그인해주세요.');
      return;
    }

    const confirmed = window.confirm('정말 이 게시글을 삭제하시겠습니까?');
    if (!confirmed) return;

    try {
      await api.delete(`/api/board/${id}`);
      alert('게시글이 삭제되었습니다.');

      if (selectedPost && selectedPost.id === id) {
        setSelectedPost(null);
      }
      if (editingId === id) {
        cancelEdit();
      }

      fetchBoards();
    } catch (err) {
      console.error('게시글 삭제 실패:', err.response?.status, err.response?.data || err.message);
      alert('게시글 삭제에 실패했습니다.');
    }
  };

  return (
    <section className="board-page">
      {/* 게시판 상단 헤더 */}
      <div className="board-page-header">
        <div>
          <h2>자유 탐사 게시판</h2>
          <p>안될과학 대원들과 과학 이야기와 탐사 기록을 공유하세요.</p>
        </div>
        <span className="board-total-badge">전체 {boards.length}건</span>
      </div>

      {/* 글쓰기 폼 */}
      <form className="board-write-form" onSubmit={handleCreateSubmit}>
        <div className="board-write-meta">
          <span>새 게시글 작성</span>
          <span>{isLoggedIn ? `작성자: ${user || '로그인 사용자'}` : '로그인 후 작성 가능'}</span>
        </div>

        <input
          type="text"
          className="board-field-input"
          placeholder="제목을 입력하세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="board-field-textarea"
          placeholder="내용을 입력하세요"
          rows="4"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <div className="board-write-actions">
          <button type="submit" className="board-action-btn board-btn-submit">
            글 등록
          </button>
        </div>
      </form>

      {/* 특정 id 게시글 상세 조회 영역 */}
      {selectedPost && (
        <div className="board-detail-card">
          <div className="board-detail-top">
            <div>
              <span className="board-detail-num">글 번호 #{selectedPost.id}</span>
              <h3>{selectedPost.title}</h3>
            </div>
            <button
              type="button"
              className="board-action-btn board-btn-neutral"
              onClick={() => setSelectedPost(null)}
            >
              닫기
            </button>
          </div>
          <p className="board-detail-writer">작성자: {getWriterName(selectedPost.writer)}</p>
          <p className="board-detail-body">{selectedPost.content}</p>
        </div>
      )}

      {/* 전체 게시글 목록 */}
      <div className="board-posts-wrap">
        {loading ? (
          <p className="board-message">게시글을 불러오는 중입니다...</p>
        ) : error ? (
          <p className="board-message board-message-error">{error}</p>
        ) : boards.length === 0 ? (
          <p className="board-message">등록된 게시글이 없습니다. 첫 글을 남겨보세요.</p>
        ) : (
          boards.map((post) => (
            <article key={post.id} className="board-post-card">
              {editingId === post.id ? (
                /* 글 수정 폼 */
                <form
                  className="board-edit-box"
                  onSubmit={(e) => handleUpdateSubmit(e, post.id)}
                >
                  <input
                    type="text"
                    className="board-field-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    required
                  />
                  <textarea
                    className="board-field-textarea"
                    rows="3"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    required
                  />
                  <div className="board-card-btns">
                    <button type="submit" className="board-action-btn board-btn-submit">
                      수정 저장
                    </button>
                    <button
                      type="button"
                      className="board-action-btn board-btn-neutral"
                      onClick={cancelEdit}
                    >
                      취소
                    </button>
                  </div>
                </form>
              ) : (
                /* 게시글 카드 */
                <>
                  <div className="board-post-top">
                    <button
                      type="button"
                      className="board-post-title-btn"
                      onClick={() => handleSelectPost(post.id)}
                    >
                      <span className="board-post-id">#{post.id}</span>
                      <span>{post.title}</span>
                    </button>
                    <span className="board-post-writer">
                      작성자: {getWriterName(post.writer)}
                    </span>
                  </div>

                  <p className="board-post-content">{post.content}</p>

                  <div className="board-card-btns">
                    <button
                      type="button"
                      className="board-action-btn board-btn-neutral"
                      onClick={() => handleSelectPost(post.id)}
                    >
                      상세 조회
                    </button>
                    <button
                      type="button"
                      className="board-action-btn board-btn-edit"
                      onClick={() => startEdit(post)}
                    >
                      수정
                    </button>
                    <button
                      type="button"
                      className="board-action-btn board-btn-delete"
                      onClick={() => handleDelete(post.id)}
                    >
                      삭제
                    </button>
                  </div>
                </>
              )}
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Board;