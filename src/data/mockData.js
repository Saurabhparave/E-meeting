/**
 * Isolated mock data matching the Figma Meeting-Dashboard screens and realistic
 * multi-committee / multi-page interactions. Replaceable via meetingService.js.
 */

export const USER_PROFILE = {
  firstName: 'Virajkumar',
  fullTitle: 'Mr.Virajkumar',
  email: 'virajkumar@emeetings.com',
  avatar: './assets/images/avatar-virajkumar.png',
  weeklySummary:
    'Welcome, you have 6 meetings to finish in this week. your progress activity is excellent',
  drawerSubtitle: 'Form your vision and mission, View your buisness meetings for today',
};

export const MEETING_TIMESTAMP_LABEL = 'Monday, August 01, 2026 at 3.30 p.m.';

export const COMMITTEES = [
  { key: 'nrc', name: 'Nomination and Remuneration Committee' },
  { key: 'board', name: 'Board Committee' },
  { key: 'audit', name: 'Audit Committee' },
  { key: 'talent', name: 'Talent Committee' },
  { key: 'stakeholders', name: 'Stakeholders Relationship Committee' },
  { key: 'csr', name: 'Corporate Social Responsibility Committee' },
  { key: 'legislative', name: 'Legislative Committee' },
  { key: 'special', name: 'Special Committee' },
];

export const COMMITTEE_FILTER_OPTIONS = [
  { key: 'all', label: 'Recent Meetings' },
  { key: 'board', label: 'Board Committee' },
  { key: 'audit', label: 'Audit Committee' },
  { key: 'nrc', label: 'NRC Committee' },
];

/**
 * Dashboard meeting cards (sorted Live -> Upcoming -> Past in meetingService).
 */
export const MEETINGS = [
  {
    id: 'm-ongoing-3rd-board',
    title: '3rd Board Meeting',
    committeeKey: 'board',
    committeeName: 'Board Committee',
    dateLabel: '02 Aug',
    calendarDay: 2,
    timeRange: '12:45 - 2:00 pm',
    status: 'ongoing',
    meetingSubtitle: 'Nomination and Remuneration Committee - 68th NRC Meeting',
    meetingHeaderTime: 'Monday, August 01, 2026 at 3.30 p.m.',
  },
  {
    id: 'm-upcoming-3rd-board',
    title: '4th Board Meeting',
    committeeKey: 'board',
    committeeName: 'Board Committee',
    dateLabel: '03 Aug',
    calendarDay: 3,
    timeRange: '02:30 - 3:45 pm',
    status: 'upcoming',
    meetingSubtitle: 'Board Committee - 4th Board Meeting',
    meetingHeaderTime: 'Tuesday, August 03, 2026 at 2.30 p.m.',
  },
  {
    id: 'm-audit-q2',
    title: '5th Audit Meeting',
    committeeKey: 'audit',
    committeeName: 'Audit Committee',
    dateLabel: '05 Aug',
    calendarDay: 5,
    timeRange: '04:00 - 5:15 pm',
    status: 'upcoming',
    meetingSubtitle: 'Audit Committee - 5th Audit Review Meeting',
    meetingHeaderTime: 'Thursday, August 05, 2026 at 4.00 p.m.',
  },
  {
    id: 'm-upcoming-nrc-69',
    title: '69th NRC Meeting',
    committeeKey: 'nrc',
    committeeName: 'NRC Committee',
    dateLabel: '06 Aug',
    calendarDay: 6,
    timeRange: '11:00 - 12:15 pm',
    status: 'upcoming',
    meetingSubtitle: 'Nomination and Remuneration Committee - 69th NRC Meeting',
    meetingHeaderTime: 'Friday, August 06, 2026 at 11.00 a.m.',
  },
  {
    id: 'm-past-3rd-board',
    title: '2nd Board Meeting',
    committeeKey: 'board',
    committeeName: 'Board Committee',
    dateLabel: '01 Aug',
    calendarDay: 1,
    timeRange: '12:45 - 2:00 pm',
    status: 'past',
    meetingSubtitle: 'Board Committee - 2nd Board Meeting',
    meetingHeaderTime: 'Monday, August 01, 2026 at 12.45 p.m.',
  },
  {
    id: 'm-past-audit-4',
    title: '4th Audit Meeting',
    committeeKey: 'audit',
    committeeName: 'Audit Committee',
    dateLabel: '30 Jul',
    calendarDay: 30,
    timeRange: '03:00 - 4:00 pm',
    status: 'past',
    meetingSubtitle: 'Audit Committee - 4th Audit Meeting',
    meetingHeaderTime: 'Friday, July 30, 2026 at 3.00 p.m.',
  },
];

export const ARCHIVE_MEETINGS = [
  {
    id: 'arch-4th-board',
    dateLabel: '09 Feb',
    title: '4th Board Meeting',
    committeeKey: 'board',
    committeeName: 'Board Committee',
    time: '11:00AM',
    documentId: 'doc-grant-policy',
  },
  {
    id: 'arch-5th-audit',
    dateLabel: '11 Feb',
    title: '5th Audit Meeting',
    committeeKey: 'audit',
    committeeName: 'Audit Committee',
    time: '04:00PM',
    documentId: 'doc-info-security',
  },
  {
    id: 'arch-6th-board',
    dateLabel: '14 Feb',
    title: '6th Board Meeting',
    committeeKey: 'board',
    committeeName: 'Board Committee',
    time: '11:00AM',
    documentId: 'doc-strategic-initiative',
  },
  {
    id: 'arch-7th-audit-1',
    dateLabel: '16 Feb',
    title: '7th Audit Meeting',
    committeeKey: 'audit',
    committeeName: 'Audit Committee',
    time: '04:00PM',
    documentId: 'doc-procurement',
  },
  {
    id: 'arch-68th-nrc',
    dateLabel: '18 Feb',
    title: '68th NRC Meeting',
    committeeKey: 'nrc',
    committeeName: 'Nomination and Remuneration Committee',
    time: '03:30PM',
    documentId: 'doc-grant-policy',
  },
  {
    id: 'arch-talent-1',
    dateLabel: '21 Feb',
    title: '2nd Talent Review',
    committeeKey: 'talent',
    committeeName: 'Talent Committee',
    time: '02:00PM',
    documentId: 'doc-strategic-initiative',
  },
  {
    id: 'arch-stakeholder-1',
    dateLabel: '23 Feb',
    title: 'Stakeholder Brief',
    committeeKey: 'stakeholders',
    committeeName: 'Stakeholders Relationship Committee',
    time: '10:30AM',
    documentId: 'doc-info-security',
  },
  {
    id: 'arch-csr-1',
    dateLabel: '25 Feb',
    title: 'Annual CSR Review',
    committeeKey: 'csr',
    committeeName: 'Corporate Social Responsibility Committee',
    time: '01:00PM',
    documentId: 'doc-grant-policy',
  },
  {
    id: 'arch-legislative-1',
    dateLabel: '27 Feb',
    title: 'Compliance Update',
    committeeKey: 'legislative',
    committeeName: 'Legislative Committee',
    time: '03:00PM',
    documentId: 'doc-procurement',
  },
  {
    id: 'arch-special-1',
    dateLabel: '28 Feb',
    title: 'Special Strategy Session',
    committeeKey: 'special',
    committeeName: 'Special Committee',
    time: '05:00PM',
    documentId: 'doc-strategic-initiative',
  },
];

export const AGENDA_ITEMS = [
  {
    id: 'ag-1',
    number: '1',
    title: 'To consider and approve requests for grant of leave of absence to the Members of the committee',
    category: 'Approval',
    documentId: 'doc-grant-policy',
    attachmentCount: 2,
    subItems: [
      {
        id: 'ag-1-1',
        number: '1',
        text: 'To review and recommend to the Board for its approval various policies of the Company',
        details: [
          {
            id: 'ag-1-1-a',
            number: '1',
            text: 'To review and recommend to the Board for its approval various policies of the Company',
          },
          {
            id: 'ag-1-1-b',
            number: '2',
            text: 'To consider and approve requests for grant of leave of absence to the Members of the committee',
          },
        ],
      },
      {
        id: 'ag-1-2',
        number: '2',
        text: 'To elect the Chairperson and ascertain the quorum',
        details: [
          {
            id: 'ag-1-2-a',
            number: '1',
            text: 'Verify quorum attendance roster and confirm virtual participation records.',
          },
        ],
      },
      {
        id: 'ag-1-3',
        number: '3',
        text: 'To confirm minutes of the previous committee meeting',
        details: [],
      },
    ],
  },
  {
    id: 'ag-2',
    number: '2',
    title: 'To consider and recommend to the Board for its approval the appointment of Mr G as the Company Secretary of the Company',
    category: 'Approval',
    documentId: 'doc-info-security',
    attachmentCount: 3,
    subItems: [
      {
        id: 'ag-2-1',
        number: '1',
        text: 'Review candidate qualifications, ICSI membership credentials, and remuneration terms.',
        details: [],
      },
    ],
  },
  {
    id: 'ag-3',
    number: '3',
    title: 'To consider and recommend to the Board for its approval the Re-appointment of S whose term expires on September 3, 2020',
    category: 'Approval',
    documentId: 'doc-procurement',
    attachmentCount: 1,
    subItems: [
      {
        id: 'ag-3-1',
        number: '1',
        text: 'Evaluate independent director performance report and tenure compliance checklist.',
        details: [],
      },
    ],
  },
];

export const SHARED_DOCUMENTS = [
  {
    id: 'doc-info-security',
    title: 'Information Security Policy',
    date: '08 Aug 2026',
  },
  {
    id: 'doc-strategic-initiative',
    title: 'Strategic Initiative Report',
    date: '06 Aug 2026',
  },
  {
    id: 'doc-procurement',
    title: 'Procurement Policy',
    date: '04 Aug 2026',
  },
];

export const QUICK_ACCESS_ITEMS = [
  {
    id: 'qa-1',
    title: 'Quarterly Business Review',
    date: '12 Sep 2026',
    documentId: 'doc-grant-policy',
  },
  {
    id: 'qa-2',
    title: 'Strategic growth Plan',
    date: '04 Sep 2026',
    documentId: 'doc-strategic-initiative',
  },
  {
    id: 'qa-3',
    title: 'Information Security Policy',
    date: '04 Sep 2026',
    documentId: 'doc-info-security',
  },
  {
    id: 'qa-4',
    title: 'Procurement Policy',
    date: '04 Sep 2026',
    documentId: 'doc-procurement',
  },
  {
    id: 'qa-5',
    title: 'Grant Funding Guidelines',
    date: '04 Sep 2026',
    documentId: 'doc-grant-policy',
  },
];

const GRANT_POLICY_PAGE_2 = [
  'Outline: The Board needs to formally endorse the funding guidelines agreed to in principle at the Third Board meeting. The Board also needs to put in place a system to prioritize technically sound proposals in the event the amount of proposals in Round Three exceeds available resources, and to agree to develop a comprehensive policy.',
  'Decision Points:',
  '1. The Board is requested to endorse two key principles for funding grant applications:',
  'a) The Board may approve proposals and commit funds for two years up to the cumulative amount pledged until and including the current year.',
  'b) A sufficient amount of cash and/or liquid assets to meet the full cost of two years of implementation of approved grants must be deposited with the Trustee or readily available on demand prior to the Secretariat signing a grant agreement.',
  '2. The Board is requested to adopt one of the following approaches to prioritizing TRP-recommended Round 3 proposals:',
  "a) Ask the TRP to revise their current approach to recommendations in a way that will facilitate the Board's prioritization of proposals for approval",
  'OR',
  'b) Request the Secretariat in consultation with the PMPC to develop additional criteria for prioritizing among TRP-recommended proposals.',
  '3. The Board is requested to ask the Secretariat in consultation with PMPC and MEFA to develop a comprehensive policy on funding grant obligations, for approval at the October 2003 Board meeting.',
  '4. The Board is requested to ask the Secretariat in consultation with MEFA to define reserve levels as a contingency to fund successful appeals to be presented to the Board for approval at the October 2003 Board meeting.',
];

export const DOCUMENTS_BY_ID = {
  'doc-grant-policy': {
    id: 'doc-grant-policy',
    heading: 'POLICY FOR APPROVING AND FUNDING GRANT APPLICATIONS',
    totalPages: 10,
    summary:
      'Establishes two-year grant commitment funding principles, Trustee liquidity requirements prior to signing agreements, Round 3 prioritization options (TRP revision or PMPC criteria), and reserve-level policy deliverables with MEFA.',
    pages: {
      1: [
        'Executive Background: Prepared for Board review following the Third Board meeting deliberations on multi-year grant commitments and fiduciary safeguards.',
        'Scope: Applies to all Round Three and subsequent funding rounds administered through the Trustee.',
        'Key Objective: Ensure every approved proposal is backed by verifiable pledges and timely liquid assets while maintaining equitable technical prioritization.',
      ],
      2: GRANT_POLICY_PAGE_2,
      3: [
        'Financial Safeguards & Trustee Verification:',
        'The Trustee shall issue quarterly liquidity confirmations detailing pledged commitments versus cash balances available on demand.',
        'Any variance exceeding 5% of projected two-year disbursement schedules must be escalated to the Audit Committee and MEFA prior to commitment window closure.',
      ],
    },
  },
  'doc-info-security': {
    id: 'doc-info-security',
    heading: 'INFORMATION SECURITY POLICY — GOVERNANCE & BOARD ACCESS',
    totalPages: 10,
    summary:
      'Defines encryption standards, role-based access controls for Board portals, session timeout policies, and annual third-party security audit obligations.',
    pages: {
      1: [
        'Purpose: Protect confidential Board packs, circular resolutions, and committee deliberations against unauthorized access.',
        'All executive devices accessing eMeetings must enforce biometric or hardware-backed MFA and encrypted local caches.',
      ],
      2: GRANT_POLICY_PAGE_2,
    },
  },
  'doc-strategic-initiative': {
    id: 'doc-strategic-initiative',
    heading: 'STRATEGIC INITIATIVE REPORT — FY 2026-27',
    totalPages: 10,
    summary:
      'Summarizes digital governance milestones, regional expansion KPIs, and capital allocation checkpoints for Board review.',
    pages: {
      1: [
        'Strategic Highlights: Digital boardroom adoption reached 98% across all eight standing committees during Q2 2026.',
        'Capital efficiency improved by 14% following consolidated procurement governance.',
      ],
      2: GRANT_POLICY_PAGE_2,
    },
  },
  'doc-procurement': {
    id: 'doc-procurement',
    heading: 'PROCUREMENT POLICY — VENDOR OVERSIGHT & THRESHOLDS',
    totalPages: 10,
    summary:
      'Sets competitive bidding thresholds, conflict-of-interest disclosures, and Audit Committee sign-off rules for high-value contracts.',
    pages: {
      1: [
        'Policy Mandate: All capital procurements exceeding defined thresholds require three independent bids and Audit Committee review.',
        'Directors must log annual vendor conflict-of-interest declarations prior to voting on procurement items.',
      ],
      2: GRANT_POLICY_PAGE_2,
    },
  },
};

export const INITIAL_STICKY_NOTES = [
  {
    id: 'note-1',
    documentId: 'doc-grant-policy',
    page: 2,
    author: 'Rajesh',
    content: 'agree to develop a comprehensive policy.',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: '68th NRC Meeting is currently On Going',
    time: 'Just now',
    unread: true,
    route: '#/agenda',
  },
  {
    id: 'notif-2',
    title: 'Circular Resolution: Grant Funding Policy awaits your vote',
    time: '18 mins ago',
    unread: true,
    route: '#/circular-resolution',
  },
  {
    id: 'notif-3',
    title: 'Rajesh added a note on Policy Document (Page 2)',
    time: '1 hour ago',
    unread: false,
    route: '#/document',
  },
];

export const CALENDAR_WEEKS = [
  {
    monthLabel: 'July 2026',
    days: [
      { dow: 'SUN', day: 25 },
      { dow: 'MON', day: 26 },
      { dow: 'TUE', day: 27 },
      { dow: 'WED', day: 28 },
      { dow: 'THU', day: 29 },
      { dow: 'FRI', day: 30 },
      { dow: 'SAT', day: 31 },
    ],
  },
  {
    monthLabel: 'August 2026',
    days: [
      { dow: 'SUN', day: 1 },
      { dow: 'MON', day: 2 },
      { dow: 'TUE', day: 3 },
      { dow: 'WED', day: 4 },
      { dow: 'THU', day: 5 },
      { dow: 'FRI', day: 6 },
      { dow: 'SAT', day: 7 },
    ],
  },
  {
    monthLabel: 'August 2026',
    days: [
      { dow: 'SUN', day: 8 },
      { dow: 'MON', day: 9 },
      { dow: 'TUE', day: 10 },
      { dow: 'WED', day: 11 },
      { dow: 'THU', day: 12 },
      { dow: 'FRI', day: 13 },
      { dow: 'SAT', day: 14 },
    ],
  },
];

export const SECONDARY_PLACEHOLDER_VIEWS = {
  'draft-mom': {
    title: 'Draft MOM',
    subtitle: 'Minutes of Meeting drafts awaiting review and sign-off',
    badge: 'Placeholder View — Extendable Module',
    description:
      'Dedicated Figma specifications were not provided for Draft MOM. This view follows the eMeetings design system so draft minutes workflows can be integrated here seamlessly.',
    items: [
      { label: '68th NRC Meeting — Draft Minutes', meta: 'Pending Chairperson Review • 01 Aug 2026' },
      { label: '3rd Board Meeting — Draft Minutes', meta: 'Prepared by Company Secretary • 29 Jul 2026' },
    ],
  },
  'board-evaluation': {
    title: 'Board Evaluation',
    subtitle: 'Annual Board and Committee effectiveness assessments',
    badge: 'Placeholder View — Extendable Module',
    description:
      'Dedicated Figma specifications were not provided for Board Evaluation. Evaluation questionnaires and self-assessment modules can be attached to this route.',
    items: [
      { label: 'FY 2026 Board Effectiveness Survey', meta: 'Status: Ready for Director Input' },
      { label: 'Audit Committee Peer Assessment', meta: 'Status: Scheduled' },
    ],
  },
  'director-declaration': {
    title: 'Director Declaration',
    subtitle: 'Statutory disclosures and annual conflict-of-interest filings',
    badge: 'Placeholder View — Extendable Module',
    description:
      'Dedicated Figma specifications were not provided for Director Declaration. Statutory filing forms and e-sign workflows can be connected here.',
    items: [
      { label: 'Form MBP-1 Notice of Interest', meta: 'FY 2026-27 • Submitted' },
      { label: 'Independent Director Declaration', meta: 'Pending Annual Renewal' },
    ],
  },
  'notice-board': {
    title: 'Notice Board',
    subtitle: 'Official Board circulars, meeting notices, and announcements',
    badge: 'Placeholder View — Extendable Module',
    description:
      'Dedicated Figma specifications were not provided for Notice Board. Announcements and governance notices can be managed here.',
    items: [
      { label: 'Notice of 68th NRC Meeting', meta: 'Issued 25 Jul 2026' },
      { label: 'Updated Trading Window Closure Notice', meta: 'Issued 20 Jul 2026' },
    ],
  },
  directors: {
    title: 'Directors',
    subtitle: 'Board of Directors directory and committee memberships',
    badge: 'Placeholder View — Extendable Module',
    description:
      'Dedicated Figma specifications were not provided for Directors. Director profiles and attendance metrics can be integrated here.',
    items: [
      { label: 'Mr. Virajkumar — Managing Director', meta: 'Board Committee, NRC Committee' },
      { label: 'Mr. Rajesh — Independent Director', meta: 'Audit Committee, Stakeholders Committee' },
    ],
  },
  minutes: {
    title: 'Minutes',
    subtitle: 'Signed historical meeting minutes repository',
    badge: 'Placeholder View — Extendable Module',
    description:
      'Dedicated Figma specifications were not provided for Minutes. Finalized meeting minutes and digital signatures can be browsed here.',
    items: [
      { label: '67th NRC Meeting — Signed Minutes', meta: 'Approved 18 Jul 2026' },
      { label: '2nd Board Meeting — Signed Minutes', meta: 'Approved 10 Jul 2026' },
    ],
  },
  chat: {
    title: 'Chat',
    subtitle: 'Secure boardroom messaging and committee discussions',
    badge: 'Placeholder View — Extendable Module',
    description:
      'Dedicated Figma specifications were not provided for Chat. Encrypted director-to-director threads can be plugged into this route.',
    items: [
      { label: 'Board Committee Channel', meta: 'Last message from Secretariat • Today' },
      { label: 'Audit Committee Review Thread', meta: 'Last message • Yesterday' },
    ],
  },
  'about-us': {
    title: 'About us',
    subtitle: 'eMeetings Digital Board Governance Platform',
    badge: 'Platform Overview',
    description:
      'A secure digital platform for Board, Committee and Management Meetings — providing agenda review, circular resolution voting, document annotations, and committee archives.',
    items: [
      { label: 'Platform Edition', meta: 'eMeetings Enterprise Portal' },
      { label: 'Security & Compliance', meta: 'Role-based board pack access & audit trails' },
    ],
  },
};
