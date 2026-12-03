/**
 * Service abstraction layer separating UI components from mock data so
 * a backend REST/GraphQL API can be integrated without rewriting views.
 */

import {
  AGENDA_ITEMS,
  ARCHIVE_MEETINGS,
  CALENDAR_WEEKS,
  COMMITTEES,
  DOCUMENTS_BY_ID,
  MEETINGS,
  QUICK_ACCESS_ITEMS,
  SECONDARY_PLACEHOLDER_VIEWS,
  SHARED_DOCUMENTS,
  USER_PROFILE,
} from '../data/mockData.js';

export const meetingService = {
  getUserProfile() {
    return USER_PROFILE;
  },

  authenticate(email, password) {
    const cleanEmail = String(email || '').trim();
    const cleanPassword = String(password || '').trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (cleanPassword.length < 4) {
      return { ok: false, error: 'Password must be at least 4 characters.' };
    }
    return {
      ok: true,
      user: {
        ...USER_PROFILE,
        email: cleanEmail,
      },
    };
  },

  getMeetings(committeeFilter = 'all') {
    // Chronological timeline order: Past (left) -> On Going (center/initial view) -> Up Coming (right)
    const statusPriority = { past: 0, ongoing: 1, upcoming: 2 };
    const source =
      committeeFilter === 'all'
        ? MEETINGS
        : MEETINGS.filter((m) => m.committeeKey === committeeFilter);
    const list = source.length ? source : MEETINGS;
    return [...list].sort(
      (a, b) => (statusPriority[a.status] ?? 9) - (statusPriority[b.status] ?? 9)
    );
  },

  getCalendarWeeks() {
    return CALENDAR_WEEKS;
  },

  getSharedDocuments() {
    return SHARED_DOCUMENTS;
  },

  getQuickAccessItems() {
    return QUICK_ACCESS_ITEMS;
  },

  getAgendaItems(query = '', categoryFilter = 'all') {
    const q = query.trim().toLowerCase();
    return AGENDA_ITEMS.filter((item) => {
      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.subItems || []).some((s) => s.text.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  },

  getCommittees() {
    return COMMITTEES;
  },

  getArchivedMeetings(committeeKey = 'board', query = '') {
    const q = query.trim().toLowerCase();
    const byCommittee = ARCHIVE_MEETINGS.filter((item) =>
      committeeKey === 'all' ? true : item.committeeKey === committeeKey
    );
    const baseList = byCommittee.length ? byCommittee : ARCHIVE_MEETINGS;
    if (!q) {
      return baseList;
    }
    return baseList.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.committeeName.toLowerCase().includes(q) ||
        item.dateLabel.toLowerCase().includes(q)
    );
  },

  getDocumentById(documentId = 'doc-grant-policy') {
    return DOCUMENTS_BY_ID[documentId] || DOCUMENTS_BY_ID['doc-grant-policy'];
  },

  getDocumentPageLines(documentId, pageNumber) {
    const doc = this.getDocumentById(documentId);
    if (doc.pages[pageNumber]) {
      return doc.pages[pageNumber];
    }
    return [
      `${doc.heading} — Page ${pageNumber} of ${doc.totalPages}`,
      'Section Continuation: Detailed governance schedules, compliance matrices, and committee review checkpoints for this policy page.',
      'Please use the pagination controls below or the annotation tools above to review and attach comments.',
    ];
  },

  getSecondaryPlaceholder(routeKey) {
    return SECONDARY_PLACEHOLDER_VIEWS[routeKey] || null;
  },
};
