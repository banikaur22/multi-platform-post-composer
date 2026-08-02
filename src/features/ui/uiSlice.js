/**
 * uiSlice.js
 *
 * Manages cross-cutting UI state:
 *  - searchText : live search query on the Posts page
 *  - loading    : global loading flag (reserved for future async use)
 */

import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    searchText: '',
    loading:    false,
  },
  reducers: {
    setSearchText(state, action) {
      state.searchText = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
});

export const { setSearchText, setLoading } = uiSlice.actions;
export default uiSlice.reducer;
