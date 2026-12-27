import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const ua = navigator.userAgent || '';
const browserState = {
  secure: window.isSecureContext,
  webdriver: navigator.webdriver === true,
  languages: Boolean(navigator.languages?.length),
  nested: window.top !== window.self,
  userAgent: ua
};

document.documentElement.dataset.browserCheck = browserState.webdriver || browserState.nested ? 'limited' : 'passed';

createRoot(root).render(
  <React.StrictMode>
    <App browserState={browserState} />
  </React.StrictMode>
);