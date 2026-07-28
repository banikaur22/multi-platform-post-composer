/**
 * Preview.jsx
 *
 * Shows a read-only preview of what the post will look like.
 * Displays: selected platforms, post content, and attached file name.
 *
 * Props:
 *  - postText        : the composed post text
 *  - selectedPlatforms: array of selected platform keys
 *  - platformRules   : the full platformRules object
 *  - fileName        : name of the attached image file (or null)
 */

function Preview({ postText, selectedPlatforms, platformRules, fileName }) {
  // Nothing to preview yet
  const isEmpty = !postText.trim() && selectedPlatforms.length === 0;

  return (
    <div className="preview">
      <h2 className="section-title">Preview</h2>

      {isEmpty ? (
        <p className="preview-empty">
          Your post preview will appear here once you select platforms and start writing.
        </p>
      ) : (
        <div className="preview-card">

          {/* ── Platforms row ──────────────────────────── */}
          <div className="preview-section">
            <span className="preview-label">Platforms:</span>
            {selectedPlatforms.length > 0 ? (
              <div className="preview-platforms">
                {selectedPlatforms.map((key) => {
                  const p = platformRules[key];
                  return (
                    <span
                      key={key}
                      className="preview-platform-badge"
                      style={{ backgroundColor: p.color }}
                    >
                      {p.icon} {p.name}
                    </span>
                  );
                })}
              </div>
            ) : (
              <span className="preview-none">None selected</span>
            )}
          </div>

          {/* ── Post content ───────────────────────────── */}
          <div className="preview-section">
            <span className="preview-label">Content:</span>
            {postText.trim() ? (
              /* Use pre-wrap to preserve line breaks in the post */
              <p className="preview-content">{postText}</p>
            ) : (
              <span className="preview-none">No content yet</span>
            )}
          </div>

          {/* ── Attached media ─────────────────────────── */}
          <div className="preview-section">
            <span className="preview-label">Media:</span>
            {fileName ? (
              <span className="preview-filename">📎 {fileName}</span>
            ) : (
              <span className="preview-none">No media attached</span>
            )}
          </div>

        </div>
      )}
    </div>
  );
}

export default Preview;
