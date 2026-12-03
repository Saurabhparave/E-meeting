/**
 * Reusable Pagination Footer ("< Page 2 of 10 >") matching Figma 212:2004 / 212:2067.
 */

export function renderPagination({ currentPage, totalPages, target }) {
  const prevDisabled = currentPage <= 1 ? 'disabled' : '';
  const nextDisabled = currentPage >= totalPages ? 'disabled' : '';

  return `
    <div class="pagination-bar" role="navigation" aria-label="Document pagination">
      <button
        type="button"
        class="pagination-bar__btn pagination-bar__btn--prev"
        data-action="paginate"
        data-target="${target}"
        data-dir="prev"
        aria-label="Previous page"
        ${prevDisabled}
      >
        <img src="./assets/icons/chevron-dark.svg" alt="" width="30" height="30" />
      </button>

      <span class="pagination-bar__label">Page ${currentPage} of ${totalPages}</span>

      <button
        type="button"
        class="pagination-bar__btn pagination-bar__btn--next"
        data-action="paginate"
        data-target="${target}"
        data-dir="next"
        aria-label="Next page"
        ${nextDisabled}
      >
        <img src="./assets/icons/chevron-dark.svg" alt="" width="30" height="30" />
      </button>
    </div>
  `;
}
