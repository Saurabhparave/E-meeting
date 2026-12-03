/**
 * Reusable eMeetings brand pill (light variant for Header, dark variant for Login).
 */

export function renderBrandLogo({ variant = 'light', href = '#/dashboard' } = {}) {
  const cls = variant === 'dark' ? 'brand-pill brand-pill--dark' : 'brand-pill brand-pill--light';
  const tag = href ? 'a' : 'div';
  const hrefAttr = href ? `href="${href}"` : '';

  return `
    <${tag} class="${cls}" ${hrefAttr} aria-label="eMeetings Home">
      <img class="brand-pill__logo" src="./assets/icons/logo-f1.svg" alt="" width="44" height="50" />
      <span class="brand-pill__text">eMeetings</span>
    </${tag}>
  `;
}
