/**
 * PostsPage.jsx
 *
 * Shows all posts saved from the Compose page.
 *
 * Features:
 *  - Total post count badge
 *  - Search by title or content (SearchBar → uiSlice)
 *  - Filter by platform (FilterBar → platformSlice)
 *  - Inline edit modal
 *  - Delete with confirmation
 *  - Toggle Draft ↔ Published on the status badge
 *  - Empty-state prompt with a link back to Compose
 *
 * All data comes from the Redux store via memoized selectors.
 */

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import PostCard  from '../components/PostCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

import { deletePost, toggleStatus, updatePost } from '../features/posts/postsSlice';
import { selectFilteredPosts, selectTotalPosts } from '../features/posts/postsSelectors';

// Available platforms for the edit-form dropdown
const PLATFORMS = ['Twitter', 'Instagram', 'LinkedIn'];

function PostsPage() {
  const dispatch      = useDispatch();
  const filteredPosts = useSelector(selectFilteredPosts);
  const totalPosts    = useSelector(selectTotalPosts);

  // Edit modal state
  const [editingPost, setEditingPost] = useState(null);
  const [editForm,    setEditForm]    = useState({ title: '', content: '', platform: '' });

  // ── Handlers ─────────────────────────────────────────

  function handleEdit(post) {
    setEditingPost(post);
    setEditForm({ title: post.title, content: post.content, platform: post.platform });
  }

  function handleEditSubmit(e) {
    e.preventDefault();
    if (!editForm.title.trim() || !editForm.content.trim()) return;
    dispatch(updatePost({ id: editingPost.id, ...editForm }));
    setEditingPost(null);
  }

  function handleDelete(id) {
    if (window.confirm('Delete this post?')) {
      dispatch(deletePost(id));
    }
  }

  function handleToggle(id) {
    dispatch(toggleStatus(id));
  }

  // ── Render ────────────────────────────────────────────

  return (
    <div className="page posts-page">

      {/* ── Page header ──────────────────────────────── */}
      <div className="posts-header">
        <h1>📋 My Posts</h1>
        <span className="posts-count">
          {totalPosts} post{totalPosts !== 1 ? 's' : ''} saved
        </span>
      </div>

      {/* ── No posts yet ─────────────────────────────── */}
      {totalPosts === 0 ? (
        <div className="empty-state">
          <p>📭 No posts yet.</p>
          <p>
            Go to{' '}
            <Link to="/compose" className="empty-link">✍️ Compose</Link>
            {' '}and click <strong>Save to Posts</strong>.
          </p>
        </div>
      ) : (
        <>
          {/* Search + Filter */}
          <SearchBar />
          <FilterBar />

          {/* Post grid or no-match state */}
          {filteredPosts.length === 0 ? (
            <div className="empty-state">
              <p>😕 No posts match your search or filter.</p>
            </div>
          ) : (
            <div className="posts-grid">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* ── Edit Modal ───────────────────────────────── */}
      {editingPost && (
        <div className="modal-overlay" onClick={() => setEditingPost(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>✏️ Edit Post</h2>
            <form onSubmit={handleEditSubmit} className="post-form">

              <label>Title</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                required
              />

              <label>Content</label>
              <textarea
                rows={5}
                value={editForm.content}
                onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                required
              />

              <label>Platform</label>
              <select
                value={editForm.platform}
                onChange={(e) => setEditForm({ ...editForm, platform: e.target.value })}
              >
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>

              <div className="form-actions">
                <button type="submit" className="btn btn-save">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditingPost(null)}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default PostsPage;
