/**
 * Agenda Page matching Figma nodes 212:1920 & 209:1535 (3-state nested accordion).
 */

import { MEETINGS } from '../data/mockData.js';
import { meetingService } from '../services/meetingService.js';
import { escapeHtml } from '../utils/dom.js';

export function renderAgendaListHtml(state) {
  const items = meetingService.getAgendaItems(state.agendaSearchQuery, state.agendaCategoryFilter);

  if (!items.length) {
    return `
      <div class="placeholder-card">
        <p class="text-page-subtitle">No agenda items match your search or filter criteria.</p>
      </div>
    `;
  }

  return items
    .map((item) => {
      const isExpanded = state.expandedAgendaIds.includes(item.id);
      const hasSubItems = Array.isArray(item.subItems) && item.subItems.length > 0;

      return `
        <article class="agenda-card" data-agenda-id="${escapeHtml(item.id)}">
          <div class="agenda-card__header">
            <h2 class="agenda-card__title">${escapeHtml(item.number)}. ${escapeHtml(item.title)}</h2>

            <div class="agenda-card__actions">
              <button
                type="button"
                class="agenda-icon-btn"
                data-action="download-agenda"
                data-id="${escapeHtml(item.id)}"
                aria-label="Download agenda item ${escapeHtml(item.number)}"
                title="Download"
              >
                <img src="./assets/icons/download.svg" alt="" width="30" height="30" />
              </button>

              <span class="agenda-card__category">${escapeHtml(item.category)}</span>

              <button
                type="button"
                class="agenda-icon-btn"
                data-action="show-attachments"
                data-count="${item.attachmentCount}"
                aria-label="${item.attachmentCount} ${
                  item.attachmentCount === 1 ? 'attachment' : 'attachments'
                }"
                title="${item.attachmentCount} ${
                  item.attachmentCount === 1 ? 'attachment' : 'attachments'
                }"
              >
                <img src="./assets/icons/attachment.svg" alt="" width="30" height="30" />
              </button>

              <button
                type="button"
                class="agenda-icon-btn"
                data-action="open-document"
                data-doc-id="${escapeHtml(item.documentId)}"
                aria-label="Open supporting document"
                title="Open Document"
              >
                <img src="./assets/icons/document-medicine.svg" alt="" width="30" height="30" />
              </button>

              ${
                hasSubItems
                  ? `
                <button
                  type="button"
                  class="agenda-icon-btn agenda-icon-btn--chevron ${isExpanded ? 'is-expanded' : ''}"
                  data-action="toggle-agenda-item"
                  data-id="${escapeHtml(item.id)}"
                  aria-expanded="${isExpanded ? 'true' : 'false'}"
                  aria-label="Toggle agenda sub-items"
                >
                  <img src="./assets/icons/chevron-dark.svg" alt="" width="30" height="30" />
                </button>
              `
                  : ''
              }
            </div>
          </div>

          ${
            isExpanded && hasSubItems
              ? `
            <div class="agenda-sublist">
              ${item.subItems
                .map((sub) => {
                  const subExpanded = state.expandedSubAgendaIds.includes(sub.id);
                  const hasDetails = Array.isArray(sub.details) && sub.details.length > 0;
                  return `
                    <div class="agenda-subitem">
                      <div class="agenda-subitem__row">
                        <p class="agenda-subitem__text">${escapeHtml(sub.number)}. ${escapeHtml(
                    sub.text
                  )}</p>
                        ${
                          hasDetails
                            ? `
                          <button
                            type="button"
                            class="agenda-subitem__toggle ${subExpanded ? 'is-expanded' : ''}"
                            data-action="toggle-sub-agenda"
                            data-id="${escapeHtml(sub.id)}"
                            aria-expanded="${subExpanded ? 'true' : 'false'}"
                            aria-label="Toggle sub-item details"
                          >
                            <img src="./assets/icons/chevron-dark.svg" alt="" width="24" height="24" />
                          </button>
                        `
                            : ''
                        }
                      </div>

                      ${
                        subExpanded && hasDetails
                          ? `
                        <div class="agenda-detail-box">
                          <ol class="agenda-detail-list">
                            ${sub.details
                              .map((det) => `<li>${escapeHtml(det.text)}</li>`)
                              .join('')}
                          </ol>
                        </div>
                      `
                          : ''
                      }
                    </div>
                  `;
                })
                .join('')}
            </div>
          `
              : ''
          }
        </article>
      `;
    })
    .join('');
}

export function renderAgendaPage(state) {
  const activeMeeting =
    MEETINGS.find((m) => m.id === state.activeMeetingId) || MEETINGS[1];

  return `
    <section aria-label="Meeting Agenda">
      <div class="page-top-row">
        <div class="page-top-row__titles">
          <h1 class="text-page-title">Agenda</h1>
          <p class="text-page-subtitle">${escapeHtml(activeMeeting.meetingSubtitle)}</p>
        </div>

        <div class="page-top-row__controls">
          <div style="position: relative;">
            <button
              type="button"
              class="filter-icon-btn"
              data-action="toggle-agenda-filter"
              aria-label="Filter agenda items"
              aria-expanded="${state.isAgendaFilterOpen ? 'true' : 'false'}"
            >
              <img src="./assets/icons/filter.svg" alt="" width="60" height="60" />
            </button>

            ${
              state.isAgendaFilterOpen
                ? `
              <div class="filter-popover" role="menu">
                ${['all', 'Approval', 'Review']
                  .map((cat) => {
                    const active = state.agendaCategoryFilter === cat ? 'is-active' : '';
                    const label = cat === 'all' ? 'All Items' : cat;
                    return `
                      <button
                        type="button"
                        role="menuitem"
                        class="filter-popover__btn ${active}"
                        data-action="select-agenda-filter"
                        data-category="${cat}"
                      >
                        ${label}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            `
                : ''
            }
          </div>

          <a href="#/archive" class="btn btn--navy">Archive</a>

          <div class="search-pill">
            <img src="./assets/icons/search.svg" alt="" width="30" height="30" />
            <label class="sr-only" for="agenda-search-input">Search agenda</label>
            <input
              id="agenda-search-input"
              type="search"
              class="search-pill__input"
              placeholder="Search"
              value="${escapeHtml(state.agendaSearchQuery)}"
              data-input-action="agenda-search"
            />
          </div>
        </div>
      </div>

      <div id="agenda-list-container" class="agenda-list">
        ${renderAgendaListHtml(state)}
      </div>
    </section>
  `;
}
