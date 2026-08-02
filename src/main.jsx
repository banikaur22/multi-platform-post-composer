/**
 * main.jsx
 *
 * Application entry point.
 * Wraps the app in:
 *  1. Redux <Provider>   — makes the store available to all components
 *  2. <BrowserRouter>    — enables React Router navigation
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import store from './app/store';
import App   from './App';
import './App.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
