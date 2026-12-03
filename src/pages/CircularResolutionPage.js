/**
 * Circular Resolution Page matching Figma node 212:1974 (updated layout).
 */

import { renderPagination } from '../components/Pagination.js';
import { meetingService } from '../services/meetingService.js';
import { escapeHtml } from '../utils/dom.js';

export function renderCircularResolutionPage(state) {
  const doc = meetingService.getDocumentById('doc-grant-policy');
  const lines = meetingService.getDocumentPageLines('doc-grant-policy', state.resolutionPage);

  return `
    <section aria-label="Circular Resolution" style="display:flex; flex-direction:column; flex:1;">
      <div class="page-top-row" style="align-items: center;">
        <div class="page-top-row__titles" style="flex-direction: row; align-items: center; gap: 16px; flex-wrap: wrap;">
          <h1 class="text-page-title">Circular Resolution</h1>
          ${
            state.resolutionDecision
              ? `<span class="placeholder-badge">Recorded Decision: ${escapeHtml(
                  state.resolutionDecision.toUpperCase()
                )}${state.resolutionComment ? ` — "${escapeHtml(state.resolutionComment)}"` : ''}</span>`
              : ''
          }
        </div>

        <div class="page-top-row__controls" style="gap: 10px;">
          <button
            type="button"
            class="btn-circle btn-circle--approve ${
              state.resolutionDecision === 'approve' ? 'btn--active-outline' : ''
            }"
            data-action="vote-resolution"
            data-decision="approve"
            aria-label="Approve"
            title="Approve"
          >
            <img src="./assets/icons/tick.svg" alt="" width="28" height="28" />
          </button>

          <button
            type="button"
            class="btn-circle btn-circle--reject ${
              state.resolutionDecision === 'reject' ? 'btn--active-outline' : ''
            }"
            data-action="vote-resolution"
            data-decision="reject"
            aria-label="Reject"
            title="Reject"
          >
            <img src="./assets/icons/close-white-x.svg" alt="" width="16" height="16" />
          </button>

          <button
            type="button"
            class="btn btn--navy ${
              state.resolutionDecision === 'abstain' ? 'btn--active-outline' : ''
            }"
            data-action="vote-resolution"
            data-decision="abstain"
          >
            Abstain
          </button>
        </div>
      </div>

      <article class="doc-reader-card">
        <h2 class="doc-reader-card__heading">${escapeHtml(doc.heading)}</h2>

        <div class="doc-reader-card__scroll">
          <div class="doc-reader-card__body">
            ${lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
          </div>
        </div>
      </article>

      <footer class="doc-footer-bar">
        <div class="doc-footer-bar__center">
          ${renderPagination({
            currentPage: state.resolutionPage,
            totalPages: doc.totalPages,
            target: 'resolution',
          })}
        </div>
      </footer>
    </section>
  `;
}
