/**
 * Persistent App Header matching Figma (212:2234 / 212:1920 / 212:1974 / 212:2041).
 */

import { renderBrandLogo } from './BrandLogo.js';
import { MEETING_TIMESTAMP_LABEL } from '../data/mockData.js';
import { escapeHtml } from '../utils/dom.js';

const TOP_NAV_ITEMS = [
  { route: '/circular-resolution', label: 'Circular Resolution' },
  { route: '/draft-mom', label: 'Draft MOM' },
  { route: '/board-evaluation', label: 'Board Evaluation' },
  { route: '/director-declaration', label: 'Director Declaration' },
];

export function renderHeader({ currentRoute, notifications, isNotificationsOpen, showTimestamp }) {
  const unreadCount = notifications.filter((n) => n.unread).length;

  return `
    <header class="app-header">
      <div class="app-header__left">
        <button
          type="button"
          class="header-menu-btn"
          data-action="toggle-menu"
          aria-label="Open navigation menu"
        >
          <img src="./assets/icons/menu-dots.svg" alt="" width="72" height="72" />
        </button>

        <span class="app-header__divider" aria-hidden="true"></span>

        ${renderBrandLogo({ variant: 'light', href: '#/dashboard' })}

        ${
          showTimestamp
            ? `<div class="timestamp-pill" aria-label="Meeting date and time">${escapeHtml(
                MEETING_TIMESTAMP_LABEL
              )}</div>`
            : ''
        }
      </div>

      <div class="app-header__right">
        <nav class="top-nav-pill" aria-label="Primary sections">
          ${TOP_NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route ? 'is-active' : '';
            return `<a class="top-nav-pill__link ${active}" href="#${item.route}">${escapeHtml(
              item.label
            )}</a>`;
          }).join('')}
        </nav>

        <div class="app-header__actions">
          <button
            type="button"
            class="header-icon-btn header-icon-btn--raw"
            data-action="toggle-notifications"
            aria-label="Notifications${unreadCount ? ` (${unreadCount} unread)` : ''}"
            aria-expanded="${isNotificationsOpen ? 'true' : 'false'}"
          >
            <img src="./assets/icons/notification-badge.svg" alt="" width="60" height="60" />
          </button>

          <button
            type="button"
            class="header-icon-btn header-icon-btn--raw"
            data-action="logout"
            aria-label="Sign out"
            title="Logout"
          >
            <img src="./assets/icons/logout.svg" alt="" width="60" height="60" />
          </button>

          ${
            isNotificationsOpen
              ? `
            <div class="notifications-popover" role="dialog" aria-label="Notifications">
              <div class="notifications-popover__header">
                <h2 class="notifications-popover__title">Notifications</h2>
                <button
                  type="button"
                  class="notifications-popover__mark"
                  data-action="mark-all-read"
                >
                  Mark all read
                </button>
              </div>
              <div class="notifications-popover__list">
                ${notifications
                  .map(
                    (n) => `
                  <button
                    type="button"
                    class="notifications-popover__item ${n.unread ? 'is-unread' : ''}"
                    data-action="open-notification"
                    data-id="${escapeHtml(n.id)}"
                    data-route="${escapeHtml(n.route)}"
                  >
                    <span class="notifications-popover__item-title">${escapeHtml(n.title)}</span>
                    <span class="notifications-popover__item-time">${escapeHtml(n.time)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }
        </div>
      </div>
    </header>
  `;
}
