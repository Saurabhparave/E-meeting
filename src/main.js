/**
 * Application entry point: mounts router, store subscriptions, and delegated event handlers.
 */

import { renderAddCommentModal } from './components/AddCommentModal.js';
import { renderHeader } from './components/Header.js';
import { renderMenuDrawer } from './components/MenuDrawer.js';
import { renderPoweredBy } from './components/PoweredByFooter.js';
import { renderAgendaListHtml, renderAgendaPage } from './pages/AgendaPage.js';
import { renderArchiveMeetingsHtml, renderArchivePage } from './pages/ArchivePage.js';
import { renderCircularResolutionPage } from './pages/CircularResolutionPage.js';
import { renderDashboardPage } from './pages/DashboardPage.js';
import { renderDocumentBodyHtml, renderDocumentPage } from './pages/DocumentPage.js';
import { renderLoginPage } from './pages/LoginPage.js';
import { renderSecondaryPage } from './pages/SecondaryPage.js';
import { initRouter, navigate } from './router.js';
import { meetingService } from './services/meetingService.js';
import { store } from './state/store.js';
import { escapeHtml } from './utils/dom.js';

const appRoot = document.getElementById('app');

let loginViewLocal = {
  error: '',
  showPassword: false,
  emailValue: '',
};

let lastRenderedRoute = null;
let shouldScrollMeetingsToLive = true;
let savedMeetingsScrollLeft = 0;

function renderCurrentRoute(state) {
  switch (state.currentRoute) {
    case '/dashboard':
      return renderDashboardPage(state);
    case '/agenda':
      return renderAgendaPage(state);
    case '/archive':
      return renderArchivePage(state);
    case '/circular-resolution':
      return renderCircularResolutionPage(state);
    case '/document':
      return renderDocumentPage(state);
    default: {
      const routeKey = state.currentRoute.replace(/^\//, '');
      return renderSecondaryPage(routeKey);
    }
  }
}

function renderApp(state) {
  const existingMeetingsGrid = document.querySelector('.meeting-cards-grid');
  if (existingMeetingsGrid) {
    savedMeetingsScrollLeft = existingMeetingsGrid.scrollLeft;
  }

  const routeChanged = state.currentRoute !== lastRenderedRoute;
  if (routeChanged && state.currentRoute === '/dashboard') {
    shouldScrollMeetingsToLive = true;
  }

  if (!state.isAuthenticated || state.currentRoute === '/login') {
    lastRenderedRoute = '/login';
    appRoot.innerHTML = `
      ${renderLoginPage({
        loginError: loginViewLocal.error,
        showPassword: loginViewLocal.showPassword,
        emailValue: loginViewLocal.emailValue,
      })}
      ${
        state.toast
          ? `<div class="toast-banner toast-banner--${state.toast.tone}" role="status">${escapeHtml(
              state.toast.message
            )}</div>`
          : ''
      }
    `;
    if (routeChanged) {
      const loginCard = appRoot.querySelector('.login-card');
      if (loginCard) loginCard.classList.add('is-page-entering');
    }
    return;
  }

  lastRenderedRoute = state.currentRoute;
  const showTimestamp = state.currentRoute !== '/dashboard';

  appRoot.innerHTML = `
    <div class="app-shell">
      ${renderHeader({
        currentRoute: state.currentRoute,
        notifications: state.notifications,
        isNotificationsOpen: state.isNotificationsOpen,
        showTimestamp,
      })}

      <main class="app-sheet">
        ${renderCurrentRoute(state)}
        ${renderPoweredBy()}
      </main>
    </div>

    ${renderMenuDrawer({
      isOpen: state.isMenuOpen,
      currentRoute: state.currentRoute,
    })}

    ${renderAddCommentModal(state.modalState)}

    ${
      state.toast
        ? `<div class="toast-banner toast-banner--${state.toast.tone}" role="status">${escapeHtml(
            state.toast.message
          )}</div>`
        : ''
    }
  `;

  if (routeChanged) {
    const activeSection = appRoot.querySelector('.app-sheet > section');
    if (activeSection) {
      activeSection.classList.add('is-page-entering');
    }
  }

  if (state.currentRoute === '/dashboard') {
    const meetingsGrid = appRoot.querySelector('.meeting-cards-grid');
    if (meetingsGrid) {
      if (shouldScrollMeetingsToLive) {
        shouldScrollMeetingsToLive = false;
        const focusCard =
          meetingsGrid.querySelector('.meeting-card--ongoing') ||
          meetingsGrid.querySelector('.meeting-card--upcoming');
        if (focusCard) {
          meetingsGrid.scrollLeft = focusCard.offsetLeft;
          savedMeetingsScrollLeft = meetingsGrid.scrollLeft;
        } else {
          meetingsGrid.scrollLeft = 0;
          savedMeetingsScrollLeft = 0;
        }
      } else {
        meetingsGrid.scrollLeft = savedMeetingsScrollLeft;
      }
    }
  }

  if (state.modalState.open) {
    const textarea = document.getElementById('comment-textarea');
    if (textarea) {
      textarea.focus();
    }
  }
}

function toggleIdInArray(list, id) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

/* Global click delegation */
document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) {
    const state = store.getState();
    const insideDropdown = event.target.closest('[data-dropdown="committee"]');
    const insideNotif = event.target.closest('.app-header__actions');
    const insideAgendaFilter = event.target.closest('.page-top-row__controls');
    if (state.isCommitteeDropdownOpen && !insideDropdown) {
      store.setState({ isCommitteeDropdownOpen: false });
    }
    if (state.isNotificationsOpen && !insideNotif) {
      store.setState({ isNotificationsOpen: false });
    }
    if (state.isAgendaFilterOpen && !insideAgendaFilter) {
      store.setState({ isAgendaFilterOpen: false });
    }
    return;
  }

  const action = target.dataset.action;
  const state = store.getState();

  switch (action) {
    /* Login */
    case 'toggle-password-visibility': {
      const emailInput = document.getElementById('login-email');
      loginViewLocal.emailValue = emailInput ? emailInput.value : loginViewLocal.emailValue;
      loginViewLocal.showPassword = !loginViewLocal.showPassword;
      renderApp(store.getState());
      break;
    }

    case 'forgot-password':
      store.showToast('Demo access: enter any valid email and 4+ character password.', 'info');
      break;

    /* Header & Menu Drawer */
    case 'toggle-menu':
      store.setState({ isMenuOpen: !state.isMenuOpen, isNotificationsOpen: false });
      break;

    case 'close-menu':
      if (!event.target.closest('[data-stop-propagation="true"]')) {
        store.setState({ isMenuOpen: false });
      }
      break;

    case 'drawer-navigate':
      store.setState({ isMenuOpen: false });
      break;

    case 'toggle-notifications':
      store.setState({
        isNotificationsOpen: !state.isNotificationsOpen,
        isCommitteeDropdownOpen: false,
      });
      break;

    case 'mark-all-read':
      store.setState({
        notifications: state.notifications.map((n) => ({ ...n, unread: false })),
      });
      break;

    case 'open-notification': {
      const notifId = target.dataset.id;
      const route = target.dataset.route || '#/dashboard';
      store.setState({
        notifications: state.notifications.map((n) =>
          n.id === notifId ? { ...n, unread: false } : n
        ),
        isNotificationsOpen: false,
      });
      window.location.hash = route;
      break;
    }

    case 'logout':
      loginViewLocal = { error: '', showPassword: false, emailValue: '' };
      store.resetSession();
      navigate('/login');
      store.showToast('You have been logged out.', 'info');
      break;

    /* Dashboard */
    case 'toggle-committee-dropdown':
      store.setState({ isCommitteeDropdownOpen: !state.isCommitteeDropdownOpen });
      break;

    case 'select-committee-filter':
      shouldScrollMeetingsToLive = true;
      store.setState({
        committeeFilter: target.dataset.key || 'all',
        isCommitteeDropdownOpen: false,
      });
      break;

    case 'calendar-week': {
      const weeks = meetingService.getCalendarWeeks();
      const delta = target.dataset.dir === 'prev' ? -1 : 1;
      const nextIdx = Math.max(
        0,
        Math.min(weeks.length - 1, state.selectedCalendarWeekIndex + delta)
      );
      const firstDay = weeks[nextIdx].days[1]?.day ?? weeks[nextIdx].days[0].day;
      store.setState({
        selectedCalendarWeekIndex: nextIdx,
        selectedCalendarDay: firstDay,
      });
      break;
    }

    case 'select-calendar-day': {
      const day = Number(target.dataset.day);
      store.setState({ selectedCalendarDay: day });
      store.showToast(`Selected August ${String(day).padStart(2, '0')}, 2026`, 'info');
      break;
    }

    case 'open-meeting':
      store.setState({ activeMeetingId: target.dataset.meetingId || 'm-ongoing-3rd-board' });
      navigate('/agenda');
      break;

    case 'open-document':
      store.setState({
        activeDocumentId: target.dataset.docId || 'doc-grant-policy',
        documentPage: 2,
        isSummaryOpen: false,
      });
      navigate('/document');
      break;

    /* Agenda */
    case 'toggle-agenda-filter':
      store.setState({ isAgendaFilterOpen: !state.isAgendaFilterOpen });
      break;

    case 'select-agenda-filter':
      store.setState({
        agendaCategoryFilter: target.dataset.category || 'all',
        isAgendaFilterOpen: false,
      });
      break;

    case 'toggle-agenda-item':
      store.setState({
        expandedAgendaIds: toggleIdInArray(state.expandedAgendaIds, target.dataset.id),
      });
      break;

    case 'toggle-sub-agenda':
      store.setState({
        expandedSubAgendaIds: toggleIdInArray(state.expandedSubAgendaIds, target.dataset.id),
      });
      break;

    case 'download-agenda':
      store.showToast('Downloading Agenda Pack PDF (mock preview)...', 'info');
      break;

    case 'show-attachments':
      store.showToast(`${target.dataset.count || 1} supporting attachment(s) linked.`, 'info');
      break;

    /* Archive */
    case 'select-archive-committee':
      store.setState({ archiveCommitteeKey: target.dataset.key || 'board' });
      break;

    case 'close-archive':
      navigate('/agenda');
      break;

    /* Circular Resolution & Document Pagination */
    case 'paginate': {
      const dir = target.dataset.dir === 'prev' ? -1 : 1;
      const targetKey = target.dataset.target;
      if (targetKey === 'resolution') {
        const doc = meetingService.getDocumentById('doc-grant-policy');
        const nextPage = Math.max(1, Math.min(doc.totalPages, state.resolutionPage + dir));
        store.setState({ resolutionPage: nextPage });
      } else if (targetKey === 'document') {
        const doc = meetingService.getDocumentById(state.activeDocumentId);
        const nextPage = Math.max(1, Math.min(doc.totalPages, state.documentPage + dir));
        store.setState({ documentPage: nextPage });
      }
      break;
    }

    case 'vote-resolution': {
      const decision = target.dataset.decision;
      store.setState({
        modalState: {
          open: true,
          mode: 'resolution-comment',
          pendingDecision: decision,
        },
      });
      break;
    }

    /* Document Page Controls */
    case 'select-doc-tool': {
      const tool = target.dataset.tool || 'select';
      if (tool === 'tag') {
        store.setState({
          activeAnnotationTool: tool,
          modalState: { open: true, mode: 'note', pendingDecision: null },
        });
      } else if (tool === 'search') {
        store.setState({
          activeAnnotationTool: tool,
          isDocumentSearchOpen: !state.isDocumentSearchOpen,
        });
        setTimeout(() => {
          const input = document.getElementById('document-search-input');
          if (input) input.focus();
        }, 0);
      } else {
        store.setState({ activeAnnotationTool: tool });
        store.showToast(`Selected annotation tool: ${tool}`, 'info');
      }
      break;
    }

    case 'open-add-note':
      store.setState({
        modalState: { open: true, mode: 'note', pendingDecision: null },
      });
      break;

    case 'toggle-notes':
      store.setState({ notesVisible: !state.notesVisible });
      break;

    case 'toggle-summary':
      store.setState({ isSummaryOpen: !state.isSummaryOpen });
      break;

    /* Modal */
    case 'close-modal':
      if (
        event.target.closest('[data-stop-propagation="true"]') &&
        target.classList.contains('modal-backdrop')
      ) {
        return;
      }
      store.setState({ modalState: { open: false, mode: 'note', pendingDecision: null } });
      break;

    default:
      break;
  }
});

/* Live search input handler without full re-render so focus stays uninterrupted */
document.addEventListener('input', (event) => {
  const inputAction = event.target.dataset?.inputAction;
  if (!inputAction) return;

  const value = event.target.value;
  if (inputAction === 'agenda-search') {
    store.state.agendaSearchQuery = value;
    const container = document.getElementById('agenda-list-container');
    if (container) {
      container.innerHTML = renderAgendaListHtml(store.getState());
    }
  } else if (inputAction === 'archive-search') {
    store.state.archiveSearchQuery = value;
    const container = document.getElementById('archive-list-container');
    if (container) {
      container.innerHTML = renderArchiveMeetingsHtml(store.getState());
    }
  } else if (inputAction === 'document-search') {
    store.state.documentSearchQuery = value;
    const container = document.getElementById('document-body-container');
    if (container) {
      container.innerHTML = renderDocumentBodyHtml(store.getState());
    }
  }
});

/* Form submissions */
document.addEventListener('submit', (event) => {
  if (event.target.id === 'login-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const result = meetingService.authenticate(email, password);

    if (!result.ok) {
      loginViewLocal.emailValue = String(email || '');
      loginViewLocal.error = result.error;
      renderApp(store.getState());
      return;
    }

    loginViewLocal = { error: '', showPassword: false, emailValue: '' };
    store.setState({
      isAuthenticated: true,
      userEmail: result.user.email,
    });
    navigate('/dashboard');
    store.showToast(`Welcome back, ${result.user.firstName}!`, 'success');
    return;
  }

  if (event.target.id === 'add-comment-form') {
    event.preventDefault();
    const formData = new FormData(event.target);
    const comment = String(formData.get('comment') || '').trim();
    if (!comment) {
      store.showToast('Please enter a comment before sending.', 'error');
      return;
    }

    const state = store.getState();
    if (state.modalState.mode === 'resolution-comment' && state.modalState.pendingDecision) {
      const decision = state.modalState.pendingDecision;
      store.setState({
        resolutionDecision: decision,
        resolutionComment: comment,
        modalState: { open: false, mode: 'note', pendingDecision: null },
      });
      store.showToast(`Resolution vote recorded (Demo): ${decision.toUpperCase()}`, 'success');
    } else {
      const user = meetingService.getUserProfile();
      const newNote = {
        id: `note-${Date.now()}`,
        documentId: state.activeDocumentId,
        page: state.documentPage,
        author: user.firstName,
        content: comment,
      };
      store.setState({
        stickyNotes: [...state.stickyNotes, newNote],
        notesVisible: true,
        modalState: { open: false, mode: 'note', pendingDecision: null },
      });
      store.showToast(`Sticky note added to Page ${state.documentPage}.`, 'success');
    }
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const state = store.getState();
    if (
      state.modalState.open ||
      state.isMenuOpen ||
      state.isNotificationsOpen ||
      state.isCommitteeDropdownOpen ||
      state.isAgendaFilterOpen
    ) {
      store.setState({
        isMenuOpen: false,
        isNotificationsOpen: false,
        isCommitteeDropdownOpen: false,
        isAgendaFilterOpen: false,
        modalState: { open: false, mode: 'note', pendingDecision: null },
      });
    }
  }
});

store.subscribe(renderApp);
initRouter();
renderApp(store.getState());
