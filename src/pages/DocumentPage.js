/**
 * Document Page matching Figma node 212:2041.
 */

import { renderPagination } from '../components/Pagination.js';
import { meetingService } from '../services/meetingService.js';
import { escapeHtml } from '../utils/dom.js';

const ANNOTATION_TOOLS = [
  { key: 'select', label: 'Pointer', icon: './assets/icons/tool-select.svg' },
  { key: 'pan', label: 'Hand / Pan', icon: './assets/icons/tool-pan.svg' },
  { key: 'pen', label: 'Pen', icon: './assets/icons/tool-pen.svg' },
  { key: 'eraser', label: 'Eraser', icon: './assets/icons/tool-eraser.svg' },
  { key: 'brush', label: 'Highlight', icon: './assets/icons/tool-brush.svg' },
  { key: 'tag', label: 'Sticky Note Tag', icon: './assets/icons/tool-tag.svg' },
  { key: 'search', label: 'Search Document', icon: './assets/icons/tool-search.svg' },
];

function highlightText(line, query) {
  const safe = escapeHtml(line);
  const q = query.trim();
  if (!q) {
    return safe;
  }
  const escapedQuery = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  return safe.replace(regex, '<mark>$1</mark>');
}

export function renderDocumentBodyHtml(state) {
  const lines = meetingService.getDocumentPageLines(state.activeDocumentId, state.documentPage);
  const visibleNotes = state.notesVisible
    ? state.stickyNotes.filter(
        (note) => note.documentId === state.activeDocumentId && note.page === state.documentPage
      )
    : [];

  return `
    ${
      visibleNotes.length > 0
        ? `
      <aside class="sticky-notes-layer" aria-label="Document sticky notes">
        ${visibleNotes
          .map(
            (note) => `
          <div class="sticky-note">
            <h3 class="sticky-note__author">${escapeHtml(note.author)}</h3>
            <div class="sticky-note__inner">${escapeHtml(note.content)}</div>
          </div>
        `
          )
          .join('')}
      </aside>
    `
        : ''
    }
    <div class="doc-reader-card__body">
      ${lines.map((line) => `<p>${highlightText(line, state.documentSearchQuery)}</p>`).join('')}
    </div>
  `;
}

export function renderDocumentPage(state) {
  const doc = meetingService.getDocumentById(state.activeDocumentId);

  return `
    <section aria-label="Document Viewer" style="display:flex; flex-direction:column; flex:1;">
      <div class="page-top-row">
        <div class="page-top-row__titles">
          <h1 class="text-page-title">Document</h1>
        </div>

        <div class="page-top-row__controls">
          ${
            state.isDocumentSearchOpen
              ? `
            <div class="search-pill" style="min-width: 210px; height: 52px;">
              <img src="./assets/icons/search.svg" alt="" width="24" height="24" />
              <label class="sr-only" for="document-search-input">Find in document</label>
              <input
                id="document-search-input"
                type="search"
                class="search-pill__input"
                placeholder="Find in page..."
                value="${escapeHtml(state.documentSearchQuery)}"
                data-input-action="document-search"
              />
            </div>
          `
              : ''
          }

          <div class="doc-toolbar" role="toolbar" aria-label="Annotation tools">
            ${ANNOTATION_TOOLS.map((tool) => {
              const active = state.activeAnnotationTool === tool.key ? 'is-active' : '';
              return `
                <button
                  type="button"
                  class="doc-tool-btn ${active}"
                  data-action="select-doc-tool"
                  data-tool="${tool.key}"
                  aria-label="${escapeHtml(tool.label)}"
                  aria-pressed="${state.activeAnnotationTool === tool.key ? 'true' : 'false'}"
                  title="${escapeHtml(tool.label)}"
                >
                  <img src="${tool.icon}" alt="" width="40" height="40" />
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      ${
        state.isSummaryOpen
          ? `<div class="doc-summary-banner"><strong>Summary:</strong> ${escapeHtml(doc.summary)}</div>`
          : ''
      }

      <article class="doc-reader-card">
        <h2 class="doc-reader-card__heading">${escapeHtml(doc.heading)}</h2>

        <div id="document-body-container" class="doc-reader-card__scroll">
          ${renderDocumentBodyHtml(state)}
        </div>
      </article>

      <footer class="doc-footer-bar">
        <div class="doc-footer-bar__center">
          ${renderPagination({
            currentPage: state.documentPage,
            totalPages: doc.totalPages,
            target: 'document',
          })}
        </div>

        <div class="doc-footer-bar__actions">
          <button type="button" class="btn btn--navy" data-action="open-add-note">
            Add Note
          </button>
          <button type="button" class="btn btn--navy" data-action="toggle-notes">
            ${state.notesVisible ? 'Hide Notes' : 'Show Notes'}
          </button>
          <button
            type="button"
            class="btn btn--navy ${state.isSummaryOpen ? 'btn--active-outline' : ''}"
            data-action="toggle-summary"
          >
            Summary
          </button>
        </div>
      </footer>
    </section>
  `;
}
