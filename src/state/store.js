/**
 * Lightweight reactive client-side state store.
 */

import { INITIAL_NOTIFICATIONS, INITIAL_STICKY_NOTES } from '../data/mockData.js';

const initialState = {
  isAuthenticated: false,
  userEmail: 'virajkumar@emeetings.com',
  currentRoute: '/login',
  isMenuOpen: false,
  isNotificationsOpen: false,
  committeeFilter: 'all',
  selectedCalendarWeekIndex: 1, // August 2026 (01-07)
  selectedCalendarDay: 2, // MON 02 highlighted in Figma
  activeMeetingId: 'm-ongoing-3rd-board',
  archiveCommitteeKey: 'board',
  archiveSearchQuery: '',
  agendaSearchQuery: '',
  agendaCategoryFilter: 'all',
  expandedAgendaIds: ['ag-1'],
  expandedSubAgendaIds: ['ag-1-1'],
  activeDocumentId: 'doc-grant-policy',
  documentPage: 2, // Matches "Page 2 of 10" in Figma
  resolutionPage: 2, // Matches "Page 2 of 10" in Figma
  resolutionDecision: null, // 'approve' | 'reject' | 'abstain' | null
  resolutionComment: '',
  notesVisible: true,
  activeAnnotationTool: 'select', // 'select' | 'pan' | 'pen' | 'eraser' | 'brush' | 'tag' | 'search'
  isSummaryOpen: false,
  isDocumentSearchOpen: false,
  documentSearchQuery: '',
  stickyNotes: INITIAL_STICKY_NOTES,
  notifications: INITIAL_NOTIFICATIONS,
  modalState: {
    open: false,
    mode: 'note', // 'note' | 'resolution-comment'
    pendingDecision: null,
  },
  toast: null, // { id, message, tone: 'info' | 'success' | 'error' }
};

class Store {
  constructor() {
    this.state = { ...initialState };
    this.listeners = new Set();
    this.toastTimer = null;
  }

  getState() {
    return this.state;
  }

  setState(updater) {
    const patch = typeof updater === 'function' ? updater(this.state) : updater;
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((listener) => listener(this.state));
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  showToast(message, tone = 'info') {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    const id = Date.now();
    this.setState({ toast: { id, message, tone } });
    this.toastTimer = setTimeout(() => {
      if (this.state.toast && this.state.toast.id === id) {
        this.setState({ toast: null });
      }
    }, 3200);
  }

  resetSession() {
    this.setState({
      isAuthenticated: false,
      isMenuOpen: false,
      isNotificationsOpen: false,
      modalState: { open: false, mode: 'note', pendingDecision: null },
    });
  }
}

export const store = new Store();
