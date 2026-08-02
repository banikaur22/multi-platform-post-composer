/**
 * FilterBar.jsx
 *
 * Renders platform filter pill buttons on the Posts page.
 * Dispatches setSelectedPlatform when a button is clicked.
 * The active filter is highlighted.
 */

import { useDispatch, useSelector } from 'react-redux';
import { setSelectedPlatform } from '../features/platform/platformSlice';

const PLATFORM_ICONS = {
  All:       '🌐',
  Twitter:   '🐦',
  Instagram: '📸',
  LinkedIn:  '💼',
};

function FilterBar() {
  const dispatch         = useDispatch();
  const platforms        = useSelector((state) => state.platform.platforms);
  const selectedPlatform = useSelector((state) => state.platform.selectedPlatform);

  return (
    <div className="filter-bar">
      <span className="filter-label">Filter:</span>
      {platforms.map((platform) => (
        <button
          key={platform}
          className={`filter-btn ${selectedPlatform === platform ? 'filter-btn--active' : ''}`}
          onClick={() => dispatch(setSelectedPlatform(platform))}
        >
          {PLATFORM_ICONS[platform]} {platform}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
