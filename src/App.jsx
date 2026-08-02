/**
 * App.jsx
 *
 * Root component — defines the two pages and wraps them with Navbar.
 *
 * Routes:
 *  /         → redirect to /compose
 *  /compose  → Compose page (Post Composer + Save to Posts)
 *  /posts    → Posts page   (Redux-powered post manager)
 *  *         → 404 fallback
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar      from './components/Navbar';
import ComposePage from './pages/ComposePage';
import PostsPage   from './pages/PostsPage';

function App() {
  return (
    <div className="app">
      {/* Persistent navbar at the top */}
      <Navbar />

      <main className="app-content">
        <Routes>
          {/* Redirect root to /compose */}
          <Route path="/"        element={<Navigate to="/compose" replace />} />
          <Route path="/compose" element={<ComposePage />} />
          <Route path="/posts"   element={<PostsPage />}   />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="page centered">
                <h2>404 — Page not found</h2>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
