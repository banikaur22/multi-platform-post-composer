/**
 * ComposePage.jsx
 *
 * The original Post Composer UI — now connected to Redux.
 *
 * What's the same as before:
 *  - Platform selector with checkboxes (Twitter, Instagram, LinkedIn)
 *  - Textarea with real-time character counting and validation
 *  - Media uploader (filename display, no backend)
 *  - Live preview panel
 *  - Clear button
 *
 * What's new:
 *  - "Save to Posts" button — dispatches addPost() to the Redux store
 *    and navigates to /posts so you can see the saved post.
 *  - The Publish button still works as before (shows success banner).
 *  - A "View My Posts →" link appears after saving.
 */

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import platformRules    from '../data/platformRules';
import PlatformSelector from '../components/PlatformSelector';
import PostComposer     from '../components/PostComposer';
import MediaUploader    from '../components/MediaUploader';
import Preview          from '../components/Preview';

import { addPost } from '../features/posts/postsSlice';

// Convert platformRules object → array of [key, value] pairs for PlatformSelector
const platformEntries = Object.entries(platformRules);

function ComposePage() {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();

  // ── Local composer state (same as the original App.jsx) ─────────────────
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [postText,           setPostText]          = useState('');
  const [mediaFile,          setMediaFile]         = useState(null);

  // Controls the "published" success banner
  const [published, setPublished] = useState(false);
  // Controls the "saved to posts" success banner
  const [saved,     setSaved]     = useState(false);

  // ── Validation ───────────────────────────────────────────────────────────
  // Publish/Save are enabled only when:
  //  1. At least one platform selected
  //  2. Post text is non-empty
  //  3. Text does NOT exceed any selected platform's limit
  const isValid =
    selectedPlatforms.length > 0 &&
    postText.trim().length > 0 &&
    selectedPlatforms.every(
      (key) => postText.length <= platformRules[key].maxChars
    );

  // ── Handlers ─────────────────────────────────────────────────────────────

  function handlePlatformToggle(key) {
    setSelectedPlatforms((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]
    );
    setPublished(false);
    setSaved(false);
  }

  function handleTextChange(text) {
    setPostText(text);
    setPublished(false);
    setSaved(false);
  }

  function handleFileSelect(file) {
    setMediaFile(file);
    setPublished(false);
    setSaved(false);
  }

  /** Original publish behaviour — shows a success banner in the composer */
  function handlePublish() {
    setPublished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * NEW — Save to Redux store.
   * Uses the first selected platform as the post's platform field.
   * Auto-generates a title from the first line of the post text.
   */
  function handleSaveToPosts() {
    if (!isValid) return;

    // Use the first line (up to 60 chars) as the title
    const firstLine = postText.split('\n')[0].trim();
    const title     = firstLine.length > 60
      ? firstLine.slice(0, 60) + '…'
      : firstLine || 'Untitled Post';

    dispatch(addPost({
      title,
      content:       postText,
      // Use the first selected platform as the canonical platform
      platform:      platformRules[selectedPlatforms[0]].name,
      mediaFileName: mediaFile ? mediaFile.name : null,
    }));

    setSaved(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleClear() {
    setSelectedPlatforms([]);
    setPostText('');
    setMediaFile(null);
    setPublished(false);
    setSaved(false);
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="compose-page">

      {/* ── Success: Saved to Posts ─────────────────────── */}
      {saved && (
        <div className="success-banner" role="alert">
          💾 Post saved to your Posts list!{' '}
          <button
            className="banner-link-btn"
            onClick={() => navigate('/posts')}
          >
            View My Posts →
          </button>
        </div>
      )}

      {/* ── Success: Published ─────────────────────────── */}
      {published && (
        <div className="success-banner" role="alert">
          🎉 Post published to{' '}
          {selectedPlatforms.map((k) => platformRules[k].name).join(', ')}!
        </div>
      )}

      <div className="app-main">

        {/* ── Left column: composer controls ─────────────── */}
        <div className="app-left">

          <PlatformSelector
            platforms={platformEntries}
            selectedPlatforms={selectedPlatforms}
            onToggle={handlePlatformToggle}
          />

          <PostComposer
            postText={postText}
            onTextChange={handleTextChange}
            selectedPlatforms={selectedPlatforms}
            platformRules={platformRules}
          />

          <MediaUploader
            fileName={mediaFile ? mediaFile.name : null}
            onFileSelect={handleFileSelect}
          />

          {/* ── Action buttons ──────────────────────────── */}
          <div className="action-buttons">
            {/* Save to Posts — dispatches to Redux, redirects to /posts */}
            <button
              className="btn btn-save"
              onClick={handleSaveToPosts}
              disabled={!isValid}
              title={!isValid ? 'Fix validation errors before saving' : 'Save to your Posts list'}
            >
              💾 Save to Posts
            </button>

            {/* Publish — original behaviour, shows banner */}
            <button
              className="btn btn-publish"
              onClick={handlePublish}
              disabled={!isValid}
              title={!isValid ? 'Fix validation errors before publishing' : 'Mark as published'}
            >
              🚀 Publish
            </button>

            {/* Clear — reset the whole form */}
            <button className="btn btn-clear" onClick={handleClear}>
              🗑️ Clear
            </button>
          </div>

          {/* Validation hint */}
          {!isValid && (
            <p className="publish-hint">
              {selectedPlatforms.length === 0
                ? 'Select at least one platform to save or publish.'
                : postText.trim().length === 0
                ? 'Write something before saving or publishing.'
                : 'Fix the character limit errors above.'}
            </p>
          )}

        </div>{/* end .app-left */}

        {/* ── Right column: live preview ──────────────────── */}
        <div className="app-right">
          <Preview
            postText={postText}
            selectedPlatforms={selectedPlatforms}
            platformRules={platformRules}
            fileName={mediaFile ? mediaFile.name : null}
          />
        </div>

      </div>{/* end .app-main */}
    </div>
  );
}

export default ComposePage;
