/**
 * postsSelectors.js
 *
 * Memoized selectors using createSelector.
 * They only re-compute when the relevant slice of state actually changes,
 * preventing unnecessary re-renders.
 *
 * Selectors:
 *  - selectAllPosts        : every post
 *  - selectPublishedPosts  : only Published posts
 *  - selectPostsByPlatform : filtered by selectedPlatform
 *  - selectFilteredPosts   : platform filter + search text combined
 *  - selectTotalPosts      : count of all posts
 */

import { createSelector } from '@reduxjs/toolkit';

// Raw input selectors — these are cheap; no memoization needed
const selectPostsArray       = (state) => state.posts.posts;
const selectSelectedPlatform = (state) => state.platform.selectedPlatform;
const selectSearchText       = (state) => state.ui.searchText;

// ── Memoized selectors ──────────────────────────────────────────────────

export const selectAllPosts = createSelector(
  [selectPostsArray],
  (posts) => posts
);

export const selectPublishedPosts = createSelector(
  [selectPostsArray],
  (posts) => posts.filter((p) => p.status === 'Published')
);

export const selectPostsByPlatform = createSelector(
  [selectPostsArray, selectSelectedPlatform],
  (posts, platform) => {
    if (platform === 'All') return posts;
    return posts.filter((p) => p.platform === platform);
  }
);

// Combines platform filter AND search — this is what PostsPage renders
export const selectFilteredPosts = createSelector(
  [selectPostsByPlatform, selectSearchText],
  (posts, searchText) => {
    if (!searchText.trim()) return posts;
    const lower = searchText.toLowerCase();
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.content.toLowerCase().includes(lower)
    );
  }
);

export const selectTotalPosts = createSelector(
  [selectPostsArray],
  (posts) => posts.length
);
