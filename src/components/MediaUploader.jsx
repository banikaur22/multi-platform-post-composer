/**
 * MediaUploader.jsx
 *
 * Provides a file-input button for image selection.
 * No actual upload happens — we just read and display the file name.
 *
 * Props:
 *  - fileName  : name of the currently selected file (or null)
 *  - onFileSelect: function called with the File object when user picks one
 */

function MediaUploader({ fileName, onFileSelect }) {
  /**
   * Handle the file input change event.
   * We grab the first selected file and pass it up to the parent.
   */
  function handleChange(e) {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  }

  /**
   * Clear the selected file.
   * We also reset the input value so the same file can be re-selected.
   */
  function handleClear() {
    onFileSelect(null);
    // Reset the file input so onChange fires again if the same file is chosen
    const input = document.getElementById("media-input");
    if (input) input.value = "";
  }

  return (
    <div className="media-uploader">
      <h2 className="section-title">Attach Media</h2>

      <div className="media-row">
        {/* Hidden native file input — only accepts images */}
        <input
          id="media-input"
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="media-input-hidden"
          aria-label="Upload image"
        />

        {/* Visible styled button that triggers the hidden input */}
        <label htmlFor="media-input" className="media-upload-btn">
          📎 Choose Image
        </label>

        {/* Show selected file name, or a placeholder */}
        <span className="media-filename">
          {fileName ? fileName : "No file selected"}
        </span>

        {/* Clear button — only visible when a file is selected */}
        {fileName && (
          <button
            type="button"
            onClick={handleClear}
            className="media-clear-btn"
            aria-label="Remove selected file"
          >
            ✕
          </button>
        )}
      </div>

      {/* Helper text */}
      <p className="media-hint">Supported formats: JPG, PNG, GIF, WEBP</p>
    </div>
  );
}

export default MediaUploader;
