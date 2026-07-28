/**
 * CharacterCounter.jsx
 *
 * Displays the current character count for a specific platform.
 * The color changes based on how close the user is to the limit:
 *   - Green  : plenty of space remaining
 *   - Orange : within the warning threshold
 *   - Red    : limit exceeded
 *
 * Props:
 *  - current   : number of characters typed so far
 *  - max       : the platform's character limit
 *  - warning   : number of remaining chars that triggers a warning
 *  - color     : the platform's brand color (used for the bar)
 *  - platform  : platform display name (e.g. "Twitter")
 */

function CharacterCounter({ current, max, warning, color, platform }) {
  // How many characters are left
  const remaining = max - current;

  // Calculate fill percentage for the progress bar (capped at 100%)
  const fillPercent = Math.min((current / max) * 100, 100);

  // Determine status for colour coding
  const isOver    = current > max;
  const isWarning = !isOver && remaining <= warning;

  // Pick the right colour class
  const statusClass = isOver
    ? "counter--over"
    : isWarning
    ? "counter--warning"
    : "counter--ok";

  // Pick the progress bar colour
  const barColor = isOver ? "#e53e3e" : isWarning ? "#dd6b20" : color;

  return (
    <div className={`character-counter ${statusClass}`}>
      {/* Platform label and count display */}
      <div className="counter-row">
        <span className="counter-platform">{platform}</span>
        <span className="counter-numbers">
          <strong>{current}</strong> / {max.toLocaleString()}
          {isOver
            ? ` (${Math.abs(remaining)} over limit)`
            : ` (${remaining} remaining)`}
        </span>
      </div>

      {/* Visual progress bar */}
      <div className="counter-bar-bg">
        <div
          className="counter-bar-fill"
          style={{
            width: `${fillPercent}%`,
            backgroundColor: barColor,
          }}
        />
      </div>
    </div>
  );
}

export default CharacterCounter;
