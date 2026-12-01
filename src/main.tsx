import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { startClickCounting } from './lib/track';
import { startSiteContactTracking } from './lib/siteAnalytics';

startClickCounting();
startSiteContactTracking();

const rootElement = document.getElementById('root')!;

// If pre-rendered HTML exists in #root from build-time SSG, hydrate it; otherwise createRoot
if (rootElement.hasChildNodes()) {
  hydrateRoot(
    rootElement,
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
} else {
  createRoot(rootElement).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
}
