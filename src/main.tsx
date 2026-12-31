import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';
import { isHindiPage } from './data/languages';
import { startClickCounting } from './lib/track';
import { startSiteContactTracking } from './lib/siteAnalytics';

startClickCounting();
startSiteContactTracking();

const rootElement = document.getElementById('root')!;

async function start() {
  const hindi = isHindiPage(window.location.pathname) ? (await import('./hindi/HindiSite')).hindiSite : undefined;
  const app = (
    <React.StrictMode>
      <BrowserRouter>
        <App hindi={hindi} />
      </BrowserRouter>
    </React.StrictMode>
  );
  // If pre-rendered HTML exists in #root from build-time SSG, hydrate it; otherwise createRoot
  if (rootElement.hasChildNodes()) hydrateRoot(rootElement, app);
  else createRoot(rootElement).render(app);
}

void start();
