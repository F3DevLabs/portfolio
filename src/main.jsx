import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import logo from './assets/logo.png';

const link = document.querySelector("link[rel~='icon']");
if (!link) {
  const newLink = document.createElement('link');
  newLink.rel = 'icon';
  document.head.appendChild(newLink);
  newLink.href = logo;
} else {
  link.href = logo;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
