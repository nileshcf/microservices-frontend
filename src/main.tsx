/**
 * main.tsx — Application Entry Point
 *
 * The equivalent of Spring Boot's `public static void main(String[] args)`.
 * Bootstraps React, wraps the tree in global providers, and mounts to the DOM.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App          from './App';
import AppProviders from './providers/AppProviders';
import './index.css'; // Tailwind base styles

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('[main] Root element "#root" not found in document. Check index.html.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>,
);
