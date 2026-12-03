/**
 * Clean, consistent sub-views for navigation links without dedicated Figma frames.
 */

import { meetingService } from '../services/meetingService.js';
import { escapeHtml } from '../utils/dom.js';

export function renderSecondaryPage(routeKey) {
  const data = meetingService.getSecondaryPlaceholder(routeKey);
  if (!data) {
    return `
      <section class="placeholder-card">
        <h1 class="text-page-title">Page Not Found</h1>
        <p class="text-page-subtitle">The requested section could not be located.</p>
      </section>
    `;
  }

  return `
    <section aria-label="${escapeHtml(data.title)}">
      <div class="page-top-row">
        <div class="page-top-row__titles">
          <h1 class="text-page-title">${escapeHtml(data.title)}</h1>
          <p class="text-page-subtitle">${escapeHtml(data.subtitle)}</p>
        </div>
      </div>

      <div class="placeholder-card">
        <span class="placeholder-badge">${escapeHtml(data.badge)}</span>
        <p class="doc-reader-card__body" style="margin:0;">${escapeHtml(data.description)}</p>

        <div class="placeholder-list">
          ${data.items
            .map(
              (item) => `
            <div class="placeholder-list__item">
              <strong style="font-weight:500; color:var(--color-ink-primary);">${escapeHtml(
                item.label
              )}</strong>
              <span style="font-size:14px; color:var(--color-ink-muted);">${escapeHtml(
                item.meta
              )}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
