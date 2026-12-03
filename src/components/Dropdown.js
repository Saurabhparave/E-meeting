/**
 * Recent Meetings filter dropdown matching Figma component set 77:3628.
 */

import { COMMITTEE_FILTER_OPTIONS } from '../data/mockData.js';
import { escapeHtml } from '../utils/dom.js';

export function renderCommitteeDropdown({ selectedKey, isOpen }) {
  const activeOption =
    COMMITTEE_FILTER_OPTIONS.find((opt) => opt.key === selectedKey) || COMMITTEE_FILTER_OPTIONS[0];

  return `
    <div class="meeting-dropdown ${isOpen ? 'is-open' : ''}" data-dropdown="committee">
      <button
        type="button"
        class="meeting-dropdown__trigger"
        data-action="toggle-committee-dropdown"
        aria-haspopup="listbox"
        aria-expanded="${isOpen ? 'true' : 'false'}"
      >
        <span>${escapeHtml(activeOption.label)}</span>
        <img
          class="meeting-dropdown__chevron"
          src="./assets/icons/chevron-down.svg"
          alt=""
          width="20"
          height="20"
        />
      </button>

      <div class="meeting-dropdown__menu" role="listbox" aria-label="Filter meetings by committee">
        ${COMMITTEE_FILTER_OPTIONS.map((opt) => {
          const selected = opt.key === selectedKey ? 'is-selected' : '';
          return `
            <button
              type="button"
              role="option"
              aria-selected="${opt.key === selectedKey ? 'true' : 'false'}"
              class="meeting-dropdown__option ${selected}"
              data-action="select-committee-filter"
              data-key="${escapeHtml(opt.key)}"
            >
              ${escapeHtml(opt.label)}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
