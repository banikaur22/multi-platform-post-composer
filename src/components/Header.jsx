/**
 * Header.jsx
 * 
 * A simple header component that displays the app title and subtitle.
 * This is a presentational (stateless) component — it only renders UI.
 */

function Header() {
  return (
    <header className="header">
      {/* App title */}
      <h1 className="header-title">📝 Multi-Platform Post Composer</h1>

      {/* Short description shown below the title */}
      <p className="header-subtitle">
        Write once, publish everywhere — Twitter, Instagram &amp; LinkedIn
      </p>
    </header>
  );
}

export default Header;
