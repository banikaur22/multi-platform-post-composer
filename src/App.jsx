/**
 * App.jsx
 *
 * Root component — owns all application state and passes it down
 * to child components as props.
 *
 * State:
 *  - selectedPlatforms : array of platform keys the user has checked
 *  - postText          : the text typed in the composer textarea
 *  - mediaFile         : the File object selected via MediaUploader (or null)
 *  - published         : boolean — true after the user clicks Publish
 *
 * Key logic:
 *  - isValid      : true only when at least one platform is selected,
 *                   post text is non-empty, and no platform's limit is exceeded
 *  - handlePublish: shows a success alert and resets state
 *  - handleClear  : resets all state back to defaults
 */

import { useState } from "react";

import platformRules    from "./data/platformRules";
import Header           from "./components/Header";
import PlatformSelector from "./components/PlatformSelector";
import PostComposer     from "./components/PostComposer";
import MediaUploader    from "./components/MediaUploader";
import Preview          from "./components/Preview";

function App() {
  // ── State ────────────────────────────────────────────────────────────────

  // Which platforms are currently ticked (e.g. ["twitter", "linkedin"])
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);

  // The raw text in the composer textarea
  const [postText, setPostText] = useState("");

  // The File object chosen via MediaUploader, or null if none selected
  const [mediaFile, setMediaFile] = useState(null);

  // Controls the success banner shown after publishing
  const [published, setPublished] = useState(false);

  // ── Derived helpers ──────────────────────────────────────────────────────

  /**
   * Convert the platformRules object into an array of [key, value] pairs
   * so we can iterate over it in PlatformSelector.
   */
  const platformEntries = Object.entries(platformRules);

  /**
   * Determine whether the Publish button should be enabled.
   * Conditions that must ALL be true:
   *  1. At least one platform is selected
   *  2. The post has some text (not just whitespace)
   *  3. The text does NOT exceed any selected platform's limit
   */
  const isValid =
    selectedPlatforms.length > 0 &&
    postText.trim().length > 0 &&
    selectedPlatforms.every(
      (key) => postText.length <= platformRules[key].maxChars
    );

  // ── Handlers ─────────────────────────────────────────────────────────────

  /**
   * Toggle a platform's selection state.
   * If it's already selected → remove it; otherwise → add it.
   */
  function handlePlatformToggle(key) {
    setSelectedPlatforms((prev) =>
      prev.includes(key)
        ? prev.filter((p) => p !== key)   // deselect
        : [...prev, key]                   // select
    );
    // Hide the success banner whenever the user changes something
    setPublished(false);
  }

  /** Update post text and hide the success banner while the user types */
  function handleTextChange(text) {
    setPostText(text);
    setPublished(false);
  }

  /** Store the selected File object (or null when cleared) */
  function handleFileSelect(file) {
    setMediaFile(file);
    setPublished(false);
  }

  /**
   * "Publish" the post:
   *  - Show the success banner
   *  - In a real app you would send data to an API here
   */
  function handlePublish() {
    setPublished(true);
    // Scroll back to the top so the user sees the success banner
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /**
   * Reset everything back to the initial empty state
   */
  function handleClear() {
    setSelectedPlatforms([]);
    setPostText("");
    setMediaFile(null);
    setPublished(false);
  }

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="app">
      {/* ── Site header ───────────────────────────── */}
      <Header />

      <main className="app-main">

        {/* ── Success banner (only visible after publishing) ── */}
        {published && (
          <div className="success-banner" role="alert">
            🎉 Post published successfully to{" "}
            {selectedPlatforms
              .map((k) => platformRules[k].name)
              .join(", ")}
            !
          </div>
        )}

        {/* ── Left column ────────────────────────────────────── */}
        <div className="app-left">

          {/* Step 1 — choose platforms */}
          <PlatformSelector
            platforms={platformEntries}
            selectedPlatforms={selectedPlatforms}
            onToggle={handlePlatformToggle}
          />

          {/* Step 2 — write the post */}
          <PostComposer
            postText={postText}
            onTextChange={handleTextChange}
            selectedPlatforms={selectedPlatforms}
            platformRules={platformRules}
          />

          {/* Step 3 — attach media */}
          <MediaUploader
            fileName={mediaFile ? mediaFile.name : null}
            onFileSelect={handleFileSelect}
          />

          {/* ── Action buttons ──────────────────────────── */}
          <div className="action-buttons">
            {/* Publish is disabled when validation fails */}
            <button
              className="btn btn-publish"
              onClick={handlePublish}
              disabled={!isValid}
              title={!isValid ? "Fix validation errors before publishing" : "Publish your post"}
            >
              🚀 Publish
            </button>

            {/* Clear resets the whole form */}
            <button
              className="btn btn-clear"
              onClick={handleClear}
            >
              🗑️ Clear
            </button>
          </div>

          {/* Hint text shown when the button is disabled */}
          {!isValid && (
            <p className="publish-hint">
              {selectedPlatforms.length === 0
                ? "Select at least one platform to enable publishing."
                : postText.trim().length === 0
                ? "Write something before publishing."
                : "Fix the character limit errors above to publish."}
            </p>
          )}

        </div>{/* end .app-left */}

        {/* ── Right column — live preview ──────────────────── */}
        <div className="app-right">
          <Preview
            postText={postText}
            selectedPlatforms={selectedPlatforms}
            platformRules={platformRules}
            fileName={mediaFile ? mediaFile.name : null}
          />
        </div>

      </main>
    </div>
  );
}

export default App;
