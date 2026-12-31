import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { hindiSite } from './hindi/HindiSite';

export function render(url: string) {
  const html = renderToString(
    <MemoryRouter initialEntries={[url]}>
      <App hindi={hindiSite} />
    </MemoryRouter>
  );
  return { html };
}
