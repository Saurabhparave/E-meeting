/**
 * Slide-over Menu Drawer matching Figma node 147:1948.
 */

import { USER_PROFILE } from '../data/mockData.js';
import { escapeHtml } from '../utils/dom.js';

const DRAWER_LINKS = [
  { route: '/circular-resolution', label: 'Circular Resolution', icon: './assets/icons/nav-circular-resolution.svg' },
  { route: '/notice-board', label: 'Notice Board', icon: './assets/icons/nav-notice-board.svg' },
  { route: '/directors', label: 'Directors', icon: './assets/icons/nav-directors.svg' },
  { route: '/minutes', label: 'Minutes', icon: './assets/icons/nav-minutes.svg' },
  { route: '/chat', label: 'Chat', icon: './assets/icons/nav-chat.svg' },
  { route: '/document', label: 'Documents', icon: './assets/icons/nav-documents.svg' },
  { route: '/dashboard', label: 'Quick Access', icon: './assets/icons/nav-quick-access.svg' },
  { route: '/about-us', label: 'About us', icon: './assets/icons/nav-about-us.svg' },
];

export function renderMenuDrawer({ isOpen, currentRoute }) {
  const openCls = isOpen ? 'is-open' : '';

  return `
    <div class="drawer-backdrop ${openCls}" data-action="close-menu" aria-hidden="${isOpen ? 'false' : 'true'}"></div>
    <aside
      class="menu-drawer ${openCls}"
      role="dialog"
      aria-modal="true"
      aria-label="Main Navigation"
      aria-hidden="${isOpen ? 'false' : 'true'}"
    >
      <button
        type="button"
        class="menu-drawer__close"
        data-action="close-menu"
        aria-label="Close navigation menu"
      >
        <img src="./assets/icons/close-navy.svg" alt="" width="40" height="40" />
      </button>

      <div class="menu-drawer__profile">
        <img
          class="menu-drawer__avatar"
          src="${USER_PROFILE.avatar}"
          alt="${escapeHtml(USER_PROFILE.fullTitle)}"
          width="110"
          height="110"
        />
        <h2 class="menu-drawer__greeting">Welcome ${escapeHtml(USER_PROFILE.fullTitle)},</h2>
        <p class="menu-drawer__subtitle">${escapeHtml(USER_PROFILE.drawerSubtitle)}</p>
      </div>

      <nav class="menu-drawer__nav" aria-label="Drawer links">
        ${DRAWER_LINKS.map((item) => {
          const active = currentRoute === item.route ? 'is-active' : '';
          return `
            <a
              class="menu-drawer__link ${active}"
              href="#${item.route}"
              data-action="drawer-navigate"
            >
              <img class="menu-drawer__link-icon" src="${item.icon}" alt="" width="30" height="30" />
              <span>${escapeHtml(item.label)}</span>
            </a>
          `;
        }).join('')}
      </nav>
    </aside>
  `;
}
