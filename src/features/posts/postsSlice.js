/**
 * postsSlice.js
 *
 * Manages all saved posts in the Redux store.
 *
 * Each post shape:
 *  { id, title, content, platform, status, mediaFileName }
 *
 * "title"  — first line of the composed text (auto-generated on save)
 * "status" — always starts as 'Draft'; can be toggled to 'Published'
 * "mediaFileName" — the attached image file name (or null)
 *
 * Reducers:
 *  - addPost      : save a composed post into the store
 *  - updatePost   : edit an existing post's fields
 *  - deletePost   : remove a post by id
 *  - toggleStatus : flip Draft ↔ Published
 */

import { createSlice } from '@reduxjs/toolkit';

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [], // starts empty — posts are added from the Compose page
  },
  reducers: {
    /**
     * addPost — called when the user clicks "Save to Posts" in the composer.
     * payload: { title, content, platform, mediaFileName }
     */
    addPost(state, action) {
      state.posts.unshift({
        id:            Date.now(),                    // unique id
        title:         action.payload.title,
        content:       action.payload.content,
        platform:      action.payload.platform,       // first selected platform
        mediaFileName: action.payload.mediaFileName || null,
        status:        'Draft',                       // always Draft on creation
      });
    },

    /**
     * updatePost — edit title, content, platform of an existing post.
     * payload: { id, title, content, platform }
     */
    updatePost(state, action) {
      const post = state.posts.find((p) => p.id === action.payload.id);
      if (post) {
        post.title    = action.payload.title;
        post.content  = action.payload.content;
        post.platform = action.payload.platform;
      }
    },

    /**
     * deletePost — remove post by id.
     * payload: id (number)
     */
    deletePost(state, action) {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
    },

    /**
     * toggleStatus — flip 'Draft' ↔ 'Published'.
     * payload: id (number)
     */
    toggleStatus(state, action) {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) {
        post.status = post.status === 'Draft' ? 'Published' : 'Draft';
      }
    },
  },
});

export const { addPost, updatePost, deletePost, toggleStatus } = postsSlice.actions;
export default postsSlice.reducer;
