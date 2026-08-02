/**
 * platformSlice.js
 *
 * Stores the available platforms list and the currently selected filter.
 * The platform names here match the keys used in platformRules.js
 * (Twitter, Instagram, LinkedIn) plus Facebook for the posts page filter.
 */

import { createSlice } from '@reduxjs/toolkit';

const platformSlice = createSlice({
  name: 'platform',
  initialState: {
    // "All" is a special value meaning "show every platform"
    platforms:        ['All', 'Twitter', 'Instagram', 'LinkedIn'],
    selectedPlatform: 'All',
  },
  reducers: {
    setSelectedPlatform(state, action) {
      state.selectedPlatform = action.payload;
    },
  },
});

export const { setSelectedPlatform } = platformSlice.actions;
export default platformSlice.reducer;
