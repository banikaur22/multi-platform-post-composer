/**
 * Navbar.jsx
 *
 * Top navigation bar for the unified app.
 * Shows a badge with the total saved post count next to "My Posts".
 *
 * Routes:
 *  /compose → Compose page (the original Post Composer)
 *  /posts   → Posts page   (the Redux Post Manager)
 */

import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectTotalPosts } from '../features/posts/postsSelectors';

function Navbar() {
  const totalPosts = useSelector(selectTotalPosts);

  return (
    <nav className="navbar">
      {/* Brand */}
      <div className="navbar-brand">
        📝 Post Composer
      </div>

      {/* Nav links */}
      <ul className="navbar-links">
        <li>
          <NavLink
            to="/compose"
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            ✍️ Compose
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/posts"
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            📋 My Posts
            {/* Show badge when posts exist */}
            {totalPosts > 0 && (
              <span className="nav-badge">{totalPosts}</span>
            )}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
