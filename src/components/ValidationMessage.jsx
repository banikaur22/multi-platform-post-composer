/**
 * ValidationMessage.jsx
 *
 * Displays validation feedback (error or warning) for a platform.
 * Only renders if there is something to show.
 *
 * Props:
 *  - type    : "error" | "warning" | "success"
 *  - message : the text to display
 */

function ValidationMessage({ type, message }) {
  // Don't render anything if there's no message
  if (!message) return null;

  // Pick an icon to accompany the message
  const icons = {
    error:   "❌",
    warning: "⚠️",
    success: "✅",
  };

  return (
    <div className={`validation-message validation-message--${type}`}>
      <span className="validation-icon">{icons[type]}</span>
      <span className="validation-text">{message}</span>
    </div>
  );
}

export default ValidationMessage;
