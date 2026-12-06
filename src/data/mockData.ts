import type {
  CampusZone,
  ChatMessage,
  RecruitmentPost,
  StudentProfile,
} from '../types';

export const INITIAL_RECRUITMENTS: RecruitmentPost[] = [
  {
    id: 'rec-esg-shortform',
    dDayText: 'D-2 마감임박',
    dDayNumber: 2,
    isUrgent: true,
    rewardText: '상금 300만 원',
    title: '인천시 대학생 ESG 숏폼·\n앱 서비스 공모전 팀원 모집',
    roles: [
      { label: '웹/앱 개발 1명', count: 1, category: '웹/앱 개발' },
      { label: '영상/숏폼 편집 1명', count: 1, category: '영상/숏폼' },
    ],
    beginnerFriendly: true,
    meetingPlace: '도서관 그룹스터디룸',
    meetingFrequency: '주 2회',
    weeklyHours: '주 2회 · 약 4시간',
    estimatedCost: '0원~5,000원',
    leaderName: '김도현',
    leaderInitial: '김',
    leaderDepartment: '컴퓨터시스템과 24학번',
    leaderTrustScore: 98,
    leaderCompletedCount: 3,
    leaderTags: ['#시간약속칼같음', '#역할분담명확', '#완주3회'],
    teamStatusSummary: {
      confirmed: ['기획 확정', '디자인 확정'],
      recruiting: '개발 1명 모집중',
    },
    lastSlotText: '마지막 1자리',
    viewingCount: 4,
    preferredZones: [
      { id: 'lib', name: '도서관 그룹스터디룸', costLabel: '무료 · 0원' },
      { id: 'lobby', name: '학생회관 1층 로비', costLabel: '무료 · 0원' },
      { id: 'cafe', name: '인하대 후문 카페', costLabel: '약 5,000원/회' },
      { id: 'zoom', name: '온라인 줌(Zoom)', costLabel: '비대면' },
    ],
    createdAt: 1765000000,
  },
  {
    id: 'rec-brand-ideathon',
    dDayText: 'D-5',
    dDayNumber: 5,
    isUrgent: false,
    rewardText: '대상 500만 원',
    title: '2026 대학생 브랜드 마케팅 아이디어톤',
    roles: [
      { label: '마케팅/기획 1명', count: 1, category: '마케팅/기획' },
      { label: '디자인 1명', count: 1, category: '디자인' },
    ],
    beginnerFriendly: false,
    meetingPlace: '인하대 후문 카페',
    meetingFrequency: '줌 병행',
    weeklyHours: '주 2회 · 약 3시간',
    estimatedCost: '약 5,000원/회',
    leaderName: '서지우',
    leaderInitial: '서',
    leaderDepartment: '항공경영과 23학번',
    leaderTrustScore: 96,
    leaderCompletedCount: 2,
    leaderTags: ['#PT발표강점', '#자료조사꼼꼼', '#완주2회'],
    teamStatusSummary: {
      confirmed: ['팀장 기획 확정', '영상 확정'],
      recruiting: '디자인 1명 모집중',
    },
    viewingCount: 3,
    preferredZones: [
      { id: 'cafe', name: '인하대 후문 카페', costLabel: '약 5,000원/회' },
      { id: 'lib', name: '도서관 그룹스터디룸', costLabel: '무료 · 0원' },
      { id: 'lobby', name: '학생회관 1층 로비', costLabel: '무료 · 0원' },
      { id: 'zoom', name: '온라인 줌(Zoom)', costLabel: '비대면' },
    ],
    createdAt: 1764900000,
  },
  {
    id: 'rec-capstone-hackathon',
    dDayText: 'D-7',
    dDayNumber: 7,
    isUrgent: false,
    rewardText: '상금 200만 원',
    title: '캡스톤 웹 개발 해커톤 — 캠퍼스 공강 매칭 플랫폼',
    roles: [
      { label: '웹/앱 개발 2명', count: 2, category: '웹/앱 개발' },
      { label: '디자인 1명', count: 1, category: '디자인' },
    ],
    beginnerFriendly: true,
    meetingPlace: '7호관 라운지',
    meetingFrequency: '주 2회',
    weeklyHours: '주 2회 · 약 5시간',
    estimatedCost: '0원',
    leaderName: '한민재',
    leaderInitial: '한',
    leaderDepartment: '컴퓨터정보공학과 23학번',
    leaderTrustScore: 99,
    leaderCompletedCount: 5,
    leaderTags: ['#백엔드장인', '#깃허브협업', '#완주5회'],
    teamStatusSummary: {
      confirmed: ['PM 확정', '백엔드 확정'],
      recruiting: '프론트엔드·UI 1명 모집중',
    },
    lastSlotText: '마지막 1자리',
    viewingCount: 6,
    preferredZones: [
      { id: 'lib', name: '도서관 그룹스터디룸', costLabel: '무료 · 0원' },
      { id: 'lobby', name: '학생회관 1층 로비', costLabel: '무료 · 0원' },
      { id: 'cafe', name: '인하대 후문 카페', costLabel: '약 5,000원/회' },
      { id: 'zoom', name: '온라인 줌(Zoom)', costLabel: '비대면' },
    ],
    createdAt: 1764800000,
  },
  {
    id: 'rec-incheon-shortform',
    dDayText: 'D-9',
    dDayNumber: 9,
    isUrgent: false,
    rewardText: '상금 150만 원',
    title: '인천항만공사 숏폼 영상 & 릴스 크리에이터 공모전',
    roles: [
      { label: '영상/숏폼 편집 1명', count: 1, category: '영상/숏폼' },
      { label: '마케팅/기획 1명', count: 1, category: '마케팅/기획' },
    ],
    beginnerFriendly: true,
    meetingPlace: '학생회관 1층 로비',
    meetingFrequency: '주 1회',
    weeklyHours: '주 1회 · 약 2시간',
    estimatedCost: '0원',
    leaderName: '윤하은',
    leaderInitial: '윤',
    leaderDepartment: '디지털마케팅공학과 24학번',
    leaderTrustScore: 95,
    leaderCompletedCount: 2,
    leaderTags: ['#트렌드민감', '#촬영장비보유', '#입문환영'],
    teamStatusSummary: {
      confirmed: ['출연·기획 확정'],
      recruiting: '프리미어·캡컷 편집 1명 모집중',
    },
    viewingCount: 2,
    preferredZones: [
      { id: 'lobby', name: '학생회관 1층 로비', costLabel: '무료 · 0원' },
      { id: 'lib', name: '도서관 그룹스터디룸', costLabel: '무료 · 0원' },
      { id: 'cafe', name: '인하대 후문 카페', costLabel: '약 5,000원/회' },
      { id: 'zoom', name: '온라인 줌(Zoom)', costLabel: '비대면' },
    ],
    createdAt: 1764700000,
  },
];

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'zone-library',
    shortName: '도서관 스터디룸',
    title: '도서관 그룹스터디룸 (1~4호)',
    statusText: '2실 예약 가능 · 무료',
    statusColor: 'amber',
    badgeText: '현재 2실 예약 가능',
    badgeVariant: 'amber',
    costText: '무료 · 0원',
    isFree: true,
    hasPowerWifi: true,
    lateNightAvailable: false,
    walkTimeAndActivity: '본관 도보 2분 · 지금 팀 모임 4건 진행 중',
    features: ['화이트보드', '콘센트 완비', '최대 6인'],
    actionNote: '인하공전 학생증으로 바로 예약',
  },
  {
    id: 'zone-cafe',
    shortName: '인하대 후문 카페',
    title: '인하대 후문 스터디 카페',
    statusText: '제휴 10% · 약 5,000원',
    statusColor: 'blue',
    badgeText: '제휴 팀원 10% 할인',
    badgeVariant: 'blue',
    costText: '약 5,000원/회',
    isFree: false,
    hasPowerWifi: true,
    lateNightAvailable: true,
    walkTimeAndActivity: '후문 도보 5분 · 24시 운영',
    features: ['조용한 4인 룸', '초고속 와이파이', '야간 작업 추천'],
    actionNote: '인하크루 인증 화면 제시 시 10% 할인',
  },
  {
    id: 'zone-lobby',
    shortName: '학생회관 로비',
    title: '학생회관 1층 오픈 로비',
    statusText: '좌석 여유 · 무료',
    statusColor: 'green',
    badgeText: '즉시 착석 가능',
    badgeVariant: 'green',
    costText: '무료 · 0원',
    isFree: true,
    hasPowerWifi: true,
    lateNightAvailable: false,
    walkTimeAndActivity: '정문 도보 3분 · 지금 팀 모임 3건 진행 중',
    features: ['간편 킥오프', '콘센트 테이블', '예약 불필요'],
    actionNote: '첫 대면 아이스브레이킹 미팅 추천',
  },
  {
    id: 'zone-7th-lounge',
    shortName: '7호관 라운지',
    title: '7호관 공학 창의 라운지',
    statusText: '공강 미팅 추천 · 무료',
    statusColor: 'green',
    badgeText: '공강 미팅 인기 1위',
    badgeVariant: 'green',
    costText: '무료 · 0원',
    isFree: true,
    hasPowerWifi: true,
    lateNightAvailable: true,
    walkTimeAndActivity: '공학과 건물 1분 · 지금 팀 모임 4건 진행 중',
    features: ['듀얼 모니터 구비', '초고속 와이파이', '22시까지 개방'],
    actionNote: '공강 시간 30분 단위 짧은 회의에 최적',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'other',
    text: '안녕하세요! 후문 카페나 도서관 스터디룸 대면 미팅 모두 가능해서 지원했습니다. 최근 포폴 카드 첨부드려요.',
    time: '오후 2:14',
    attachment: {
      title: 'Behance UI/UX 포트폴리오 · 완주 2회',
      subtitle: 'behance.net/sujin-inha-ux',
      url: 'https://www.behance.net',
    },
  },
];

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  name: '박지훈',
  email: '202345012@itc.ac.kr',
  department: '컴퓨터시스템과 23학번',
  roles: ['웹/앱 개발', '기획'],
  bio: '프론트엔드·앱 구현 맡습니다. 일정 칼같이 지키는 팀 좋아요!',
  trustScore: 98.5,
  completedCount: 4,
  dropoutCount: 0,
  avgResponseMinutes: 12,
  praiseTags: [
    { emoji: '🔥', label: '마감일 100% 준수', count: 4 },
    { emoji: '🤝', label: '소통이 빨라요', count: 4 },
    { emoji: '💡', label: '아이디어 구체화', count: 3 },
  ],
  portfolios: [
    {
      id: 'pf-1',
      title: '2026 앱 개발·기획 포트폴리오',
      url: 'notion.so/inhacrew-dev',
      kind: 'doc',
    },
    {
      id: 'pf-2',
      title: 'React Native & FastAPI 프로젝트 모음',
      url: 'github.com/jihoon-itc',
      kind: 'code',
    },
  ],
};

export interface TimetableCell {
  timeSlot: string;
  day: '월' | '화' | '수' | '목' | '금';
  status: '수업' | '최적' | '가능' | '빈칸';
  label?: string;
}

export const TIMETABLE_DAYS: Array<'월' | '화' | '수' | '목' | '금'> = ['월', '화', '수', '목', '금'];

export const TIMETABLE_ROWS: Array<{
  timeSlot: string;
  cells: Array<{ day: '월' | '화' | '수' | '목' | '금'; status: '수업' | '최적' | '가능' | '빈칸'; label?: string }>;
}> = [
  {
    timeSlot: '09~12',
    cells: [
      { day: '월', status: '수업', label: '수업' },
      { day: '화', status: '수업', label: '수업' },
      { day: '수', status: '수업', label: '수업' },
      { day: '목', status: '수업', label: '수업' },
      { day: '금', status: '가능', label: '11:00' },
    ],
  },
  {
    timeSlot: '14~16',
    cells: [
      { day: '월', status: '수업', label: '수업' },
      { day: '화', status: '수업', label: '수업' },
      { day: '수', status: '최적', label: '최적' },
      { day: '목', status: '수업', label: '수업' },
      { day: '금', status: '수업', label: '수업' },
    ],
  },
  {
    timeSlot: '16~18',
    cells: [
      { day: '월', status: '빈칸', label: '' },
      { day: '화', status: '수업', label: '수업' },
      { day: '수', status: '빈칸', label: '' },
      { day: '목', status: '수업', label: '수업' },
      { day: '금', status: '빈칸', label: '' },
    ],
  },
];
