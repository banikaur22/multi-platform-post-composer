/**
 * PostComposer.jsx
 *
 * The main writing area of the app.
 * Contains:
 *  - A textarea for the post content
 *  - A CharacterCounter for each selected platform
 *  - A ValidationMessage for each selected platform
 *
 * Props:
 *  - postText        : the current text in the textarea
 *  - onTextChange    : function called with new text as the user types
 *  - selectedPlatforms: array of selected platform keys
 *  - platformRules   : the full platformRules object
 */

import CharacterCounter  from "./CharacterCounter";
import ValidationMessage from "./ValidationMessage";

function PostComposer({ postText, onTextChange, selectedPlatforms, platformRules }) {

  /**
   * Build a validation result object for a given platform.
   * Returns: { type: "error"|"warning"|"success", message: string }
   */
  function getValidation(key) {
    const rule      = platformRules[key];
    const charCount = postText.length;
    const remaining = rule.maxChars - charCount;

    if (charCount === 0) {
      // No text typed yet — nothing to validate
      return { type: null, message: null };
    }

    if (charCount > rule.maxChars) {
      return {
        type: "error",
        message: `Exceeds ${rule.name} limit by ${Math.abs(remaining)} character${Math.abs(remaining) !== 1 ? "s" : ""}.`,
      };
    }

    if (remaining <= rule.warningThreshold) {
      return {
        type: "warning",
        message: `Approaching ${rule.name} limit — only ${remaining} character${remaining !== 1 ? "s" : ""} left.`,
      };
    }

    return { type: "success", message: `Looks good for ${rule.name}!` };
  }

  return (
    <div className="post-composer">
      <h2 className="section-title">Write Your Post</h2>

      {/* Main textarea */}
      <textarea
        className="composer-textarea"
        placeholder="What's on your mind? Start typing your post here..."
        value={postText}
        onChange={(e) => onTextChange(e.target.value)}
        rows={6}
        aria-label="Post content"
      />

      {/* Per-platform counters and validation — only shown when platforms are selected */}
      {selectedPlatforms.length > 0 ? (
        <div className="composer-validations">
          {selectedPlatforms.map((key) => {
            const rule       = platformRules[key];
            const validation = getValidation(key);

            return (
              <div key={key} className="composer-platform-block">
                {/* Character count with progress bar */}
                <CharacterCounter
                  current={postText.length}
                  max={rule.maxChars}
                  warning={rule.warningThreshold}
                  color={rule.color}
                  platform={rule.name}
                />

                {/* Error / warning / success message */}
                <ValidationMessage
                  type={validation.type}
                  message={validation.message}
                />
              </div>
            );
          })}
        </div>
      ) : (
        // Prompt to select a platform when none are chosen
        <p className="composer-no-platform">
          Select at least one platform above to see character limits.
        </p>
      )}
    </div>
  );
}

export default PostComposer;
