/**
 * store.js
 *
 * Central Redux store for the unified app.
 * Combines three slices:
 *  - posts    : saved post data (CRUD)
 *  - platform : platform filter selection
 *  - ui       : search text + loading state
 */

import { configureStore } from '@reduxjs/toolkit';
import postsReducer    from '../features/posts/postsSlice';
import platformReducer from '../features/platform/platformSlice';
import uiReducer       from '../features/ui/uiSlice';

const store = configureStore({
  reducer: {
    posts:    postsReducer,
    platform: platformReducer,
    ui:       uiReducer,
  },
});

export default store;
