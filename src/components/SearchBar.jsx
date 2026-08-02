/**
 * SearchBar.jsx
 *
 * Controlled input that dispatches setSearchText to uiSlice on every keystroke.
 * Used on the Posts page to filter posts by title or content in real time.
 */

import { useDispatch, useSelector } from 'react-redux';
import { setSearchText } from '../features/ui/uiSlice';

function SearchBar() {
  const dispatch   = useDispatch();
  const searchText = useSelector((state) => state.ui.searchText);

  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search posts by title or content..."
        value={searchText}
        onChange={(e) => dispatch(setSearchText(e.target.value))}
        className="search-input"
        aria-label="Search posts"
      />
      {searchText && (
        <button
          className="search-clear"
          onClick={() => dispatch(setSearchText(''))}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
