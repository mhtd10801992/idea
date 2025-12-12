import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';  // Add .jsx extension if you use App.jsx
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);