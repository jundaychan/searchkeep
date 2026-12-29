import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import { applyTheme } from './lib/state.svelte';
import { startI18nOverlay } from './i18n/overlay';

// Apply the stored theme before the first render to avoid a flash.
applyTheme();

mount(App, { target: document.getElementById('app')! });
startI18nOverlay();

// Installable as an app (PWA). The service worker caches only hashed bundles, never data or pages.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Not installable then (for example before Access is set up); the dashboard works the same.
    });
  });
}
