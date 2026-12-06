export type TabKey = 'home' | 'zones' | 'create' | 'chat' | 'profile';

export type RoleCategory = '전체' | '마케팅/기획' | '디자인' | '영상/숏폼' | '웹/앱 개발';

export interface RoleSlot {
  label: string;
  count: number;
  category: Exclude<RoleCategory, '전체'>;
}

export interface MeetingZoneOption {
  id: string;
  name: string;
  costLabel: string;
}

export interface RecruitmentPost {
  id: string;
  contestName?: string;
  posterUrl?: string | null;
  dDayText: string;
  dDayNumber: number;
  isUrgent?: boolean;
  rewardText: string;
  title: string;
  roles: RoleSlot[];
  beginnerFriendly: boolean;
  meetingPlace: string;
  meetingFrequency: string;
  weeklyHours: string;
  estimatedCost: string;
  leaderName: string;
  leaderInitial: string;
  leaderDepartment: string;
  leaderTrustScore: number;
  leaderCompletedCount: number;
  leaderTags: string[];
  teamStatusSummary: {
    confirmed: string[];
    recruiting: string;
  };
  lastSlotText?: string;
  viewingCount: number;
  preferredZones: MeetingZoneOption[];
  createdAt: number;
}

export interface CampusZone {
  id: string;
  shortName: string;
  title: string;
  statusText: string;
  statusColor: 'amber' | 'green' | 'blue';
  badgeText: string;
  badgeVariant: 'amber' | 'blue' | 'green';
  costText: string;
  isFree: boolean;
  hasPowerWifi: boolean;
  lateNightAvailable: boolean;
  walkTimeAndActivity: string;
  features: string[];
  actionNote: string;
}

export interface PortfolioLink {
  id: string;
  title: string;
  url: string;
  kind: 'doc' | 'code';
}

export interface ChatMessage {
  id: string;
  sender: 'other' | 'me' | 'system';
  text: string;
  time: string;
  attachment?: {
    title: string;
    subtitle: string;
    url: string;
  };
  meetingProposal?: {
    timeLabel: string;
    placeLabel: string;
  };
}

export interface StudentProfile {
  name: string;
  email: string;
  department: string;
  roles: string[];
  bio: string;
  trustScore: number;
  completedCount: number;
  dropoutCount: number;
  avgResponseMinutes: number;
  praiseTags: { emoji: string; label: string; count: number }[];
  portfolios: PortfolioLink[];
}
