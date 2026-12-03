/**
 * Archive Page matching Figma node 147:4046.
 */

import { meetingService } from '../services/meetingService.js';
import { escapeHtml } from '../utils/dom.js';

export function renderArchiveMeetingsHtml(state) {
  const meetings = meetingService.getArchivedMeetings(
    state.archiveCommitteeKey,
    state.archiveSearchQuery
  );

  if (!meetings.length) {
    return `<p class="text-page-subtitle">No archived meetings found for this search.</p>`;
  }

  return meetings
    .map(
      (item) => `
    <div class="archive-meeting-row">
      <div class="archive-meeting-row__left">
        <div class="archive-date-tile">${escapeHtml(item.dateLabel)}</div>
        <div class="archive-meeting-row__meta">
          <h3 class="archive-meeting-row__title">${escapeHtml(item.title)}</h3>
          <p class="archive-meeting-row__sub">${escapeHtml(item.committeeName)}</p>
          <p class="archive-meeting-row__sub">${escapeHtml(item.time)}</p>
        </div>
      </div>

      <button
        type="button"
        class="archive-doc-btn"
        data-action="open-document"
        data-doc-id="${escapeHtml(item.documentId)}"
        aria-label="Open document for ${escapeHtml(item.title)}"
      >
        <img src="./assets/icons/document-medicine.svg" alt="" width="30" height="30" />
      </button>
    </div>
  `
    )
    .join('');
}

export function renderArchivePage(state) {
  const committees = meetingService.getCommittees();
  const activeCommittee =
    committees.find((c) => c.key === state.archiveCommitteeKey) || committees[1];

  return `
    <section class="archive-section" aria-label="Committee Archives">
      <button
        type="button"
        class="archive-close-btn"
        data-action="close-archive"
        aria-label="Close Archive"
        title="Close Archive"
      >
        <img src="./assets/icons/close-red.svg" alt="" width="40" height="40" />
      </button>

      <div class="archive-split">
        <div class="committee-list" role="tablist" aria-label="Committees">
          ${committees
            .map((committee) => {
              const active = committee.key === state.archiveCommitteeKey;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${active ? 'true' : 'false'}"
                  class="committee-row ${active ? 'is-active' : ''}"
                  data-action="select-archive-committee"
                  data-key="${escapeHtml(committee.key)}"
                >
                  <span class="committee-row__left">
                    <span class="committee-row__dot" aria-hidden="true"></span>
                    <span class="committee-row__name">${escapeHtml(committee.name)}</span>
                  </span>
                  <img
                    class="committee-row__arrow"
                    src="./assets/icons/arrow-right-committee.svg"
                    alt=""
                    width="34"
                    height="34"
                  />
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="archive-split__divider" aria-hidden="true"></div>

        <div>
          <div class="archive-meetings__header">
            <h1 class="archive-meetings__title">${escapeHtml(activeCommittee.name)} Meetings</h1>

            <div class="search-pill archive-meetings__search">
              <img src="./assets/icons/search.svg" alt="" width="24" height="24" />
              <label class="sr-only" for="archive-search-input">Search archived meetings</label>
              <input
                id="archive-search-input"
                type="search"
                class="search-pill__input"
                placeholder="Search"
                value="${escapeHtml(state.archiveSearchQuery)}"
                data-input-action="archive-search"
              />
            </div>
          </div>

          <div id="archive-list-container" class="archive-meetings__list">
            ${renderArchiveMeetingsHtml(state)}
          </div>
        </div>
      </div>
    </section>
  `;
}
