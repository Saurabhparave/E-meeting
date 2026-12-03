export type MeetingStatus = 'past' | 'ongoing' | 'upcoming';

export type CommitteeKey =
  | 'all'
  | 'board'
  | 'audit'
  | 'nrc'
  | 'talent'
  | 'stakeholders'
  | 'csr'
  | 'legislative'
  | 'special';

export interface MeetingItem {
  id: string;
  title: string;
  committeeKey: Exclude<CommitteeKey, 'all'>;
  committeeName: string;
  dateLabel: string; // e.g., "09 Feb"
  calendarDay: number; // e.g., 2
  timeRange: string; // e.g., "12:45 - 2:00 PM"
  status: MeetingStatus;
  meetingHeaderTime: string;
}

export interface AgendaLeafItem {
  id: string;
  number: string;
  text: string;
}

export interface AgendaSubItem {
  id: string;
  number: string;
  text: string;
  details?: AgendaLeafItem[];
}

export interface AgendaItem {
  id: string;
  number: string;
  title: string;
  category: 'Approval' | 'Information' | 'Review';
  documentId: string;
  attachmentCount: number;
  subItems?: AgendaSubItem[];
}

export interface CommitteeInfo {
  key: Exclude<CommitteeKey, 'all'>;
  name: string;
}

export interface SharedDocument {
  id: string;
  title: string;
  subtitle: string;
  totalPages: number;
  pages: string[];
}

export interface QuickAccessItem {
  id: string;
  title: string;
  date: string;
  documentId: string;
}

export interface StickyNote {
  id: string;
  author: string;
  content: string;
  page: number;
  createdAt: string;
}

export type ResolutionDecision = 'approve' | 'reject' | 'abstain';

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  unread: boolean;
  route: string;
}
