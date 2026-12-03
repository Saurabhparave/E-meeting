/**
 * Renders the crisp "Powered by MobiTrail" attribution signature.
 * Placed cleanly in the bottom-right corner of every page (login + app sheet).
 *
 * @param {{ className?: string }} [options]
 * @returns {string} HTML markup for the signature footer
 */
export function renderPoweredBy({ className = '' } = {}) {
  const extraClass = className ? ` ${className}` : '';
  return `
    <footer class="powered-by-signature${extraClass}" aria-label="Powered by MobiTrail">
      <span class="powered-by-signature__label">Powered by</span>
      <span class="powered-by-signature__brand">
        <img
          class="powered-by-signature__mark"
          src="./assets/icons/mobitrail-mark.png"
          alt=""
          width="54"
          height="50"
        />
        <span class="powered-by-signature__wordmark">
          <span class="powered-by-signature__mobi">Mobi</span><span class="powered-by-signature__trail">Trail</span>
        </span>
      </span>
    </footer>
  `;
}
