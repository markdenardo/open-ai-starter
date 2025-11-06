import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Remove the .tsx extension
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
