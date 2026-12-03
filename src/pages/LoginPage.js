/**
 * Login Page matching Figma node 147:4051.
 */

import { renderBrandLogo } from '../components/BrandLogo.js';
import { renderPoweredBy } from '../components/PoweredByFooter.js';
import { escapeHtml } from '../utils/dom.js';

export function renderLoginPage({ loginError = '', showPassword = false, emailValue = '' } = {}) {
  return `
    <main class="login-shell">
      <section class="login-card" aria-label="Sign in to eMeetings">
        <div class="login-visual">
          <img
            class="login-visual__img"
            src="./assets/images/login-banner.png"
            alt="Manage Board Meetings Seamlessly with eMeetings"
          />
        </div>

        <div class="login-form-panel">
          ${renderBrandLogo({ variant: 'dark', href: '' })}

          <h1 class="login-heading">Welcome to e-Meetings</h1>
          <p class="login-subtitle">
            A secure digital platform for Board, Committee and Management Meetings
          </p>

          <form class="login-form" id="login-form" novalidate>
            ${
              loginError
                ? `<p class="login-form__error" role="alert">${escapeHtml(loginError)}</p>`
                : ''
            }

            <div class="input-field">
              <label class="sr-only" for="login-email">Email</label>
              <input
                id="login-email"
                name="email"
                type="email"
                class="input-field__control"
                placeholder="Enter Email"
                autocomplete="email"
                value="${escapeHtml(emailValue)}"
                required
              />
              <span class="input-field__icon-btn" aria-hidden="true">
                <img src="./assets/icons/email.svg" alt="" width="30" height="30" />
              </span>
            </div>

            <div class="input-field">
              <label class="sr-only" for="login-password">Password</label>
              <input
                id="login-password"
                name="password"
                type="${showPassword ? 'text' : 'password'}"
                class="input-field__control"
                placeholder="Enter Password"
                autocomplete="current-password"
                required
              />
              <button
                type="button"
                class="input-field__icon-btn"
                data-action="toggle-password-visibility"
                aria-label="${showPassword ? 'Hide password' : 'Show password'}"
              >
                <img src="./assets/icons/eye.svg" alt="" width="30" height="30" />
              </button>
            </div>

            <div class="login-form__forgot-row">
              <button
                type="button"
                class="login-form__forgot"
                data-action="forgot-password"
              >
                Forgot Password ?
              </button>
            </div>

            <button type="submit" class="btn btn--login">Login</button>
          </form>
        </div>

        ${renderPoweredBy({ className: 'powered-by-signature--login' })}
      </section>
    </main>
  `;
}
