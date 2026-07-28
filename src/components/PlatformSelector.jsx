/**
 * PlatformSelector.jsx
 *
 * Renders a list of social media platforms as checkboxes.
 * The parent (App.jsx) passes down the list of platforms, currently
 * selected platforms, and a handler to toggle selection.
 *
 * Props:
 *  - platforms       : array of platform objects from platformRules.js
 *  - selectedPlatforms: array of selected platform keys (e.g. ["twitter"])
 *  - onToggle        : function called when a checkbox is clicked
 */

function PlatformSelector({ platforms, selectedPlatforms, onToggle }) {
  return (
    <div className="platform-selector">
      <h2 className="section-title">Select Platforms</h2>

      <div className="platform-list">
        {/* Loop through each platform and render a checkbox card */}
        {platforms.map(([key, platform]) => {
          // Check if this platform is currently selected
          const isSelected = selectedPlatforms.includes(key);

          return (
            <label
              key={key}
              className={`platform-card ${isSelected ? "platform-card--selected" : ""}`}
              style={{ borderColor: isSelected ? platform.color : "" }}
            >
              {/* Checkbox input — calls onToggle when changed */}
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggle(key)}
                className="platform-checkbox"
              />

              {/* Platform icon and name */}
              <span className="platform-icon">{platform.icon}</span>
              <span className="platform-name">{platform.name}</span>

              {/* Show the character limit for reference */}
              <span className="platform-limit">
                {platform.maxChars.toLocaleString()} chars
              </span>
            </label>
          );
        })}
      </div>

      {/* Prompt user if no platform is selected */}
      {selectedPlatforms.length === 0 && (
        <p className="platform-hint">Please select at least one platform.</p>
      )}
    </div>
  );
}

export default PlatformSelector;
