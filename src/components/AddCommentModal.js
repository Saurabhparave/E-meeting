/**
 * Add Comment Modal matching Figma node 147:2343.
 */

import { escapeHtml } from '../utils/dom.js';

export function renderAddCommentModal({ open, mode, pendingDecision }) {
  if (!open) {
    return '';
  }

  const title =
    mode === 'resolution-comment' && pendingDecision
      ? `Add Comment (${pendingDecision.charAt(0).toUpperCase() + pendingDecision.slice(1)})`
      : 'Add Comment';

  const placeholder =
    mode === 'resolution-comment'
      ? 'Enter optional remarks for your Circular Resolution vote...'
      : 'Write your sticky note comment for this document page...';

  return `
    <div class="modal-backdrop" data-action="close-modal">
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-comment-title"
        data-stop-propagation="true"
      >
        <div class="modal-card__header">
          <h2 id="modal-comment-title" class="modal-card__title">${escapeHtml(title)}</h2>
          <button
            type="button"
            class="modal-card__close"
            data-action="close-modal"
            aria-label="Close modal"
          >
            <img src="./assets/icons/close-red.svg" alt="" width="40" height="40" />
          </button>
        </div>

        <form id="add-comment-form" data-action="submit-comment">
          <label class="sr-only" for="comment-textarea">Comment text</label>
          <textarea
            id="comment-textarea"
            name="comment"
            class="modal-card__textarea"
            placeholder="${escapeHtml(placeholder)}"
            required
          ></textarea>

          <div class="modal-card__footer" style="margin-top: 16px;">
            <button type="submit" class="btn btn--approve">Send</button>
            <button type="button" class="btn btn--navy" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `;
}
