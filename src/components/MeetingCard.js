/**
 * Gradient Meeting Status Cards (Past, On Going, Up Coming) from Figma 212:2234.
 */

import { escapeHtml } from '../utils/dom.js';

const STATUS_META = {
  past: {
    cardClass: 'meeting-card--past',
    badgeLabel: 'Past',
    badgeIcon: './assets/icons/status-past.svg',
    badgeTextClass: 'status-pill--past',
    actionLabel: 'Done',
    actionIcon: './assets/icons/check.svg',
    actionClass: 'status-pill--white status-pill--past',
  },
  ongoing: {
    cardClass: 'meeting-card--ongoing',
    badgeLabel: 'On Going',
    badgeIcon: './assets/icons/status-ongoing.svg',
    badgeTextClass: 'status-pill--ongoing',
    actionLabel: 'Connect',
    actionIcon: './assets/icons/plus.svg',
    actionClass: 'status-pill--navy',
  },
  upcoming: {
    cardClass: 'meeting-card--upcoming',
    badgeLabel: 'Up Coming',
    badgeIcon: './assets/icons/status-upcoming.svg',
    badgeTextClass: 'status-pill--upcoming',
    actionLabel: 'Scheduled',
    actionIcon: './assets/icons/plus.svg',
    actionClass: 'status-pill--navy',
  },
};

export function renderMeetingCard(meeting) {
  const meta = STATUS_META[meeting.status] || STATUS_META.upcoming;

  return `
    <button
      type="button"
      class="meeting-card ${meta.cardClass}"
      data-action="open-meeting"
      data-meeting-id="${escapeHtml(meeting.id)}"
      aria-label="${escapeHtml(meeting.title)} (${meta.badgeLabel})"
    >
      <div class="meeting-card__top">
        <span class="status-pill status-pill--white ${meta.badgeTextClass}">
          <img src="${meta.badgeIcon}" alt="" width="18" height="18" />
          <span>${meta.badgeLabel}</span>
        </span>
      </div>

      <div class="meeting-card__body">
        <h2 class="meeting-card__title">${escapeHtml(meeting.title)}</h2>
        <div class="meeting-card__time">
          <img src="./assets/icons/clock.svg" alt="" width="18" height="18" />
          <span>${escapeHtml(meeting.timeRange)}</span>
        </div>
      </div>

      <div class="meeting-card__footer">
        <span class="status-pill ${meta.actionClass}">
          <img src="${meta.actionIcon}" alt="" width="18" height="18" />
          <span>${meta.actionLabel}</span>
        </span>
      </div>
    </button>
  `;
}
