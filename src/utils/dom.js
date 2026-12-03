/**
 * Safe DOM & formatting helpers shared across views and components.
 */

/**
 * Escapes untrusted text before interpolating into HTML templates.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  const str = String(value ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Formats a two-digit calendar day string (e.g. 2 -> "02").
 * @param {number} day
 * @returns {string}
 */
export function formatDayNumber(day) {
  return String(day).padStart(2, '0');
}
