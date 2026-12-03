/**
 * Dashboard Page matching Figma node 212:2234.
 */

import { renderCommitteeDropdown } from '../components/Dropdown.js';
import { renderMeetingCard } from '../components/MeetingCard.js';
import { meetingService } from '../services/meetingService.js';
import { escapeHtml, formatDayNumber } from '../utils/dom.js';

export function renderDashboardPage(state) {
  const user = meetingService.getUserProfile();
  const meetings = meetingService.getMeetings(state.committeeFilter);
  const calendarWeeks = meetingService.getCalendarWeeks();
  const week = calendarWeeks[state.selectedCalendarWeekIndex] || calendarWeeks[1];
  const sharedDocs = meetingService.getSharedDocuments();
  const quickAccess = meetingService.getQuickAccessItems();

  return `
    <section aria-label="Dashboard">
      <div class="page-top-row">
        <div class="page-top-row__titles">
          <h1 class="text-page-title">Hey ${escapeHtml(user.firstName)},</h1>
          <p class="text-page-subtitle">${escapeHtml(user.weeklySummary)}</p>
        </div>

        <div class="page-top-row__controls">
          ${renderCommitteeDropdown({
            selectedKey: state.committeeFilter,
            isOpen: Boolean(state.isCommitteeDropdownOpen),
          })}
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="dashboard-hero-card">
          <img
            class="dashboard-hero-card__img"
            src="./assets/images/dashboard-hero.png"
            alt="Executive boardroom meeting preview"
          />
        </div>

        <div class="dashboard-main-col">
          <div class="meeting-cards-grid" aria-label="Meetings summary">
            ${meetings.map((meeting) => renderMeetingCard(meeting)).join('')}
          </div>

          <div class="dashboard-lower-box">
            <div class="dashboard-lower-left">
              <section class="calendar-widget" aria-label="Weekly schedule">
                <div class="calendar-widget__header">
                  <h2 class="calendar-widget__month">${escapeHtml(week.monthLabel)}</h2>
                  <div class="calendar-widget__nav">
                    <button
                      type="button"
                      class="circle-nav-btn circle-nav-btn--prev"
                      data-action="calendar-week"
                      data-dir="prev"
                      aria-label="Previous week"
                    >
                      <img src="./assets/icons/calendar-nav.svg" alt="" width="60" height="60" />
                    </button>
                    <button
                      type="button"
                      class="circle-nav-btn"
                      data-action="calendar-week"
                      data-dir="next"
                      aria-label="Next week"
                    >
                      <img src="./assets/icons/calendar-nav.svg" alt="" width="60" height="60" />
                    </button>
                  </div>
                </div>

                <div class="calendar-days-grid">
                  ${week.days
                    .map((item) => {
                      const isSelected = state.selectedCalendarDay === item.day;
                      return `
                        <button
                          type="button"
                          class="calendar-day-btn ${isSelected ? 'is-selected' : ''}"
                          data-action="select-calendar-day"
                          data-day="${item.day}"
                          aria-pressed="${isSelected ? 'true' : 'false'}"
                        >
                          <span class="calendar-day-btn__dow">${escapeHtml(item.dow)}</span>
                          <span class="calendar-day-btn__num">${formatDayNumber(item.day)}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </section>

              <section class="subpanel-card" aria-label="Shared Documents">
                <div class="subpanel-card__header">
                  <div class="subpanel-card__title-wrap">
                    <img src="./assets/icons/shared-docs.svg" alt="" width="40" height="40" />
                    <h2 class="subpanel-card__title">Shared Documents</h2>
                  </div>
                  <button
                    type="button"
                    class="subpanel-card__arrow"
                    data-action="open-document"
                    data-doc-id="doc-grant-policy"
                    aria-label="Open Shared Documents"
                  >
                    <img src="./assets/icons/circle-arrow-right.svg" alt="" width="40" height="40" />
                  </button>
                </div>

                <div class="shared-docs-list">
                  ${sharedDocs
                    .map(
                      (doc) => `
                    <button
                      type="button"
                      class="shared-doc-row"
                      data-action="open-document"
                      data-doc-id="${escapeHtml(doc.id)}"
                    >
                      <img src="./assets/icons/doc-list-item.svg" alt="" width="40" height="40" />
                      <span class="shared-doc-row__label">${escapeHtml(doc.title)}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </section>
            </div>

            <section class="subpanel-card" aria-label="Quick Access">
              <div class="subpanel-card__header">
                <div class="subpanel-card__title-wrap">
                  <img src="./assets/icons/thunder.svg" alt="" width="40" height="40" />
                  <h2 class="subpanel-card__title">Quick Access</h2>
                </div>
                <button
                  type="button"
                  class="subpanel-card__arrow"
                  data-action="open-document"
                  data-doc-id="doc-grant-policy"
                  aria-label="View all Quick Access items"
                >
                  <img src="./assets/icons/circle-arrow-right.svg" alt="" width="40" height="40" />
                </button>
              </div>

              <div class="quick-access-list">
                ${quickAccess
                  .map(
                    (qa) => `
                  <button
                    type="button"
                    class="quick-access-row"
                    data-action="open-document"
                    data-doc-id="${escapeHtml(qa.documentId)}"
                  >
                    <span class="quick-access-row__left">
                      <span class="bulb-badge" aria-hidden="true">
                        <img src="./assets/icons/bulb.svg" alt="" width="20" height="20" />
                      </span>
                      <span class="quick-access-row__title">${escapeHtml(qa.title)}</span>
                    </span>
                    <span class="quick-access-row__date">${escapeHtml(qa.date)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  `;
}
