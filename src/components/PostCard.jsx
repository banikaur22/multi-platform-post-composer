/**
 * PostCard.jsx
 *
 * Displays one saved post as a card on the Posts page.
 * Wrapped in React.memo — only re-renders when its own props change.
 *
 * Props:
 *  - post     : { id, title, content, platform, status, mediaFileName }
 *  - onEdit   : fn(post)  — open the edit modal
 *  - onDelete : fn(id)    — delete the post
 *  - onToggle : fn(id)    — toggle Draft ↔ Published
 */

import { memo } from 'react';

const PLATFORM_COLORS = {
  Twitter:   '#1DA1F2',
  Instagram: '#E1306C',
  LinkedIn:  '#0077B5',
};

const PLATFORM_ICONS = {
  Twitter:   '🐦',
  Instagram: '📸',
  LinkedIn:  '💼',
};

const PostCard = memo(function PostCard({ post, onEdit, onDelete, onToggle }) {
  const { id, title, content, platform, status, mediaFileName } = post;

  return (
    <div className="post-card">
      {/* ── Header: platform badge + status toggle ── */}
      <div className="post-card-header">
        <span
          className="post-platform-badge"
          style={{ backgroundColor: PLATFORM_COLORS[platform] || '#718096' }}
        >
          {PLATFORM_ICONS[platform]} {platform}
        </span>

        {/* Clicking the status badge toggles it */}
        <button
          className={`post-status-badge ${status === 'Published' ? 'status-published' : 'status-draft'}`}
          onClick={() => onToggle(id)}
          title="Click to toggle Draft / Published"
        >
          {status === 'Published' ? '✅ Published' : '📝 Draft'}
        </button>
      </div>

      {/* ── Content ─────────────────────────────── */}
      <h3 className="post-title">{title}</h3>
      <p className="post-content">{content}</p>

      {/* Show media filename if the post has one */}
      {mediaFileName && (
        <p className="post-media">📎 {mediaFileName}</p>
      )}

      {/* ── Actions ─────────────────────────────── */}
      <div className="post-card-actions">
        <button className="btn btn-edit"   onClick={() => onEdit(post)}>✏️ Edit</button>
        <button className="btn btn-delete" onClick={() => onDelete(id)}>🗑️ Delete</button>
      </div>
    </div>
  );
});

export default PostCard;
