/**
 * Lightweight hash-based SPA router with authentication guard.
 */

import { store } from './state/store.js';

const PROTECTED_ROUTES = new Set([
  '/dashboard',
  '/agenda',
  '/archive',
  '/circular-resolution',
  '/document',
  '/draft-mom',
  '/board-evaluation',
  '/director-declaration',
  '/notice-board',
  '/directors',
  '/minutes',
  '/chat',
  '/about-us',
]);

export function parseHashRoute() {
  const raw = window.location.hash || '#/login';
  const cleaned = raw.startsWith('#') ? raw.slice(1) : raw;
  const [pathPart] = cleaned.split('?');
  const normalized = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  return normalized === '/' ? '/login' : normalized;
}

export function navigate(path) {
  const target = path.startsWith('/') ? path : `/${path}`;
  if (window.location.hash !== `#${target}`) {
    window.location.hash = `#${target}`;
  } else {
    syncRouteFromHash();
  }
}

export function syncRouteFromHash() {
  let route = parseHashRoute();
  const { isAuthenticated } = store.getState();

  if (!isAuthenticated && PROTECTED_ROUTES.has(route)) {
    route = '/login';
    if (window.location.hash !== '#/login') {
      window.location.hash = '#/login';
      return;
    }
  }

  if (isAuthenticated && route === '/login') {
    route = '/dashboard';
    if (window.location.hash !== '#/dashboard') {
      window.location.hash = '#/dashboard';
      return;
    }
  }

  store.setState({
    currentRoute: route,
    isMenuOpen: false,
    isNotificationsOpen: false,
  });
}

export function initRouter() {
  window.addEventListener('hashchange', syncRouteFromHash);
  syncRouteFromHash();
}
