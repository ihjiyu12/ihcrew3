import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { RecruitmentPost, RoleCategory, RoleSlot } from '../types';

const SUPABASE_URL = 'https://pofbogtouvyqbfngnvvy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_C0HI6fNnUwPU6OKhJk_W4Q_LE3HozsQ';

declare global {
  interface Window {
    supabase?: {
      createClient: typeof createClient;
    };
  }
}

if (typeof window !== 'undefined' && !window.supabase) {
  window.supabase = { createClient };
}

export const isSupabaseConfigured =
  Boolean(SUPABASE_URL) &&
  Boolean(SUPABASE_ANON_KEY) &&
  /^https?:\/\//i.test(SUPABASE_URL);

export const supabase: SupabaseClient =
  typeof window !== 'undefined' && window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface TeamPostRow {
  id: string | number;
  title: string;
  contest_name: string | null;
  category: string | null;
  positions_status: string | null;
  leader_name: string | null;
  leader_dept: string | null;
  meeting_zone: string | null;
  dday_badge: string | null;
  poster_url: string | null;
  created_at: string;
}

export interface NewTeamPostInsert {
  title: string;
  contest_name: string;
  category: string;
  positions_status: string;
  leader_name: string;
  leader_dept: string;
  meeting_zone: string;
  dday_badge: string;
  poster_url: string | null;
}

function inferRoleCategory(text: string, fallbackCategory?: string | null): Exclude<RoleCategory, '전체'> {
  const combined = `${text} ${fallbackCategory || ''}`;
  if (combined.includes('마케팅') || combined.includes('기획')) return '마케팅/기획';
  if (combined.includes('디자인') || combined.includes('UI') || combined.includes('UX')) return '디자인';
  if (combined.includes('영상') || combined.includes('숏폼') || combined.includes('편집')) return '영상/숏폼';
  if (combined.includes('개발') || combined.includes('웹') || combined.includes('앱')) return '웹/앱 개발';
  return '웹/앱 개발';
}

function parsePositionsStatus(
  positionsStatus: string | null,
  category: string | null
): RoleSlot[] {
  const raw = (positionsStatus || '').trim();
  if (!raw) {
    const fallbackCat = inferRoleCategory(category || '', category);
    return [{ label: `${fallbackCat} 1명`, count: 1, category: fallbackCat }];
  }

  const parts = raw
    .split(/[·,/\n]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    const fallbackCat = inferRoleCategory(category || '', category);
    return [{ label: `${fallbackCat} 1명`, count: 1, category: fallbackCat }];
  }

  return parts.map((part) => {
    const countMatch = part.match(/(\d+)\s*명/);
    const count = countMatch ? Number(countMatch[1]) : 1;
    const label = countMatch ? part : `${part} 1명`;
    return {
      label,
      count,
      category: inferRoleCategory(part, category),
    };
  });
}

function parseDdayNumber(ddayBadge: string | null): number {
  if (!ddayBadge) return 99;
  const match = ddayBadge.match(/D\s*-\s*(\d+)/i);
  if (match) return Number(match[1]);
  if (ddayBadge.includes('마감') || ddayBadge.includes('오늘')) return 0;
  return 99;
}

export function mapTeamPostRowToRecruitmentPost(row: TeamPostRow): RecruitmentPost {
  const dDayText = row.dday_badge?.trim() || '모집중';
  const dDayNumber = parseDdayNumber(row.dday_badge);
  const roles = parsePositionsStatus(row.positions_status, row.category);
  const meetingParts = (row.meeting_zone || '도서관 그룹스터디룸 · 주 2회')
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const meetingPlace = meetingParts[0] || '도서관 그룹스터디룸';
  const meetingFrequency = meetingParts[1] || '주 2회';
  const leaderName = row.leader_name?.trim() || '김도현';
  const leaderDept = row.leader_dept?.trim() || '컴퓨터시스템과 24학번';
  const totalSlots = roles.reduce((acc, r) => acc + r.count, 0);

  return {
    id: String(row.id),
    contestName: row.contest_name || undefined,
    posterUrl: row.poster_url || null,
    dDayText,
    dDayNumber,
    isUrgent: dDayNumber <= 3,
    rewardText: row.contest_name?.trim() || '대외활동·공모전',
    title: row.title,
    roles,
    beginnerFriendly: true,
    meetingPlace,
    meetingFrequency,
    weeklyHours: `${meetingFrequency} · 약 4시간`,
    estimatedCost: meetingPlace.includes('카페') ? '약 5,000원/회' : '0원~5,000원',
    leaderName,
    leaderInitial: leaderName.slice(0, 1) || '인',
    leaderDepartment: leaderDept,
    leaderTrustScore: 98,
    leaderCompletedCount: 3,
    leaderTags: ['#시간약속칼같음', '#역할분담명확', '#재학생인증'],
    teamStatusSummary: {
      confirmed: ['팀장 확정'],
      recruiting: roles[0]?.label ? `${roles[0].label} 모집중` : '팀원 모집중',
    },
    lastSlotText: totalSlots === 1 ? '마지막 1자리' : undefined,
    viewingCount: 4,
    preferredZones: [
      { id: 'lib', name: '도서관 그룹스터디룸', costLabel: '무료 · 0원' },
      { id: 'lobby', name: '학생회관 1층 로비', costLabel: '무료 · 0원' },
      { id: 'cafe', name: '인하대 후문 카페', costLabel: '약 5,000원/회' },
      { id: 'zoom', name: '온라인 줌(Zoom)', costLabel: '비대면' },
    ],
    createdAt: row.created_at ? Math.floor(new Date(row.created_at).getTime() / 1000) : Math.floor(Date.now() / 1000),
  };
}

export interface FetchTeamPostsResult {
  posts: RecruitmentPost[];
  error: string | null;
}

export async function fetchTeamPosts(
  category: RoleCategory = '전체',
  sortBy: '마감임박순' | '신뢰지수순' | '최신순' = '최신순'
): Promise<FetchTeamPostsResult> {
  try {
    let query = supabase
      .from('team_posts')
      .select(
        'id, title, contest_name, category, positions_status, leader_name, leader_dept, meeting_zone, dday_badge, poster_url, created_at'
      )
      .order('created_at', { ascending: false });

    if (category !== '전체') {
      query = query.ilike('category', `%${category}%`);
    }

    const { data, error } = await query;

    if (error) {
      return {
        posts: [],
        error: error.message,
      };
    }

    const mapped = ((data || []) as TeamPostRow[]).map(mapTeamPostRowToRecruitmentPost);

    if (sortBy === '마감임박순') {
      mapped.sort((a, b) => a.dDayNumber - b.dDayNumber || b.createdAt - a.createdAt);
    } else if (sortBy === '신뢰지수순') {
      mapped.sort((a, b) => b.leaderTrustScore - a.leaderTrustScore || b.createdAt - a.createdAt);
    }

    return {
      posts: mapped,
      error: null,
    };
  } catch (err) {
    return {
      posts: [],
      error: err instanceof Error ? err.message : 'Supabase 조회 중 오류가 발생했습니다.',
    };
  }
}

export interface InsertTeamPostResult {
  post: RecruitmentPost | null;
  error: string | null;
}

export async function insertTeamPost(
  payload: NewTeamPostInsert
): Promise<InsertTeamPostResult> {
  try {
    const { data, error } = await supabase
      .from('team_posts')
      .insert([payload])
      .select(
        'id, title, contest_name, category, positions_status, leader_name, leader_dept, meeting_zone, dday_badge, poster_url, created_at'
      )
      .single();

    if (error) {
      return {
        post: null,
        error: error.message,
      };
    }

    return {
      post: mapTeamPostRowToRecruitmentPost(data as TeamPostRow),
      error: null,
    };
  } catch (err) {
    return {
      post: null,
      error: err instanceof Error ? err.message : '모집글 등록 중 오류가 발생했습니다.',
    };
  }
}

export function normalizeInhaEmail(input: string): string {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return '';
  if (trimmed.endsWith('@itc.ac.kr')) {
    return trimmed;
  }
  if (trimmed.includes('@')) {
    const localPart = trimmed.split('@')[0];
    return `${localPart}@itc.ac.kr`;
  }
  return `${trimmed}@itc.ac.kr`;
}

function mapSupabaseErrorToKorean(errorMessage?: string, status?: number): string {
  const msg = (errorMessage || '').toLowerCase();

  if (
    status === 429 ||
    msg.includes('rate limit') ||
    msg.includes('over_email_send_rate_limit') ||
    msg.includes('security purposes') ||
    msg.includes('too many requests')
  ) {
    return '잠시 후 다시 시도해 주세요. 이메일 인증번호 발송 한도를 초과했어요. (약 60초 후 재시도 가능)';
  }

  if (
    msg.includes('failed to fetch') ||
    msg.includes('network') ||
    msg.includes('fetch') ||
    msg.includes('timeout')
  ) {
    return '네트워크 연결이 원활하지 않습니다. 와이파이 또는 데이터 연결을 확인한 후 다시 시도해 주세요.';
  }

  if (msg.includes('expired') || msg.includes('otp_expired')) {
    return '인증번호 유효시간이 만료되었어요. 인증번호를 다시 받아 주세요.';
  }

  if (msg.includes('invalid') || msg.includes('token')) {
    return '인증번호 6자리가 일치하지 않아요. 메일함의 숫자를 다시 확인해 주세요.';
  }

  return '인증 요청 처리 중 문제가 발생했어요. 학번 또는 네트워크 상태를 확인해 주세요.';
}

export interface OtpActionResult {
  ok: boolean;
  email: string;
  isMock: boolean;
  message: string;
}

export async function requestStudentEmailOtp(studentInput: string): Promise<OtpActionResult> {
  const email = normalizeInhaEmail(studentInput);
  if (!email || email === '@itc.ac.kr') {
    return {
      ok: false,
      email: '',
      isMock: false,
      message: '인하공전 학번 또는 웹메일 아이디를 입력해 주세요.',
    };
  }

  try {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
      },
    });

    if (error) {
      return {
        ok: false,
        email,
        isMock: false,
        message: mapSupabaseErrorToKorean(error.message, error.status),
      };
    }

    return {
      ok: true,
      email,
      isMock: false,
      message: `${email} 메일함으로 6자리 인증번호를 발송했어요.`,
    };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : '';
    return {
      ok: false,
      email,
      isMock: false,
      message: mapSupabaseErrorToKorean(errMsg),
    };
  }
}

export async function verifyStudentEmailOtp(
  studentInput: string,
  token: string
): Promise<OtpActionResult> {
  const email = normalizeInhaEmail(studentInput);
  const cleanToken = token.replace(/\D/g, '').slice(0, 6);

  if (cleanToken.length !== 6) {
    return {
      ok: false,
      email,
      isMock: false,
      message: '6자리 인증번호를 정확히 입력해 주세요.',
    };
  }

  try {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: cleanToken,
      type: 'email',
    });

    if (error || !data.session) {
      return {
        ok: false,
        email,
        isMock: false,
        message: mapSupabaseErrorToKorean(error?.message, error?.status),
      };
    }

    return {
      ok: true,
      email,
      isMock: false,
      message: '인하공전 재학생 인증이 완료되었습니다.',
    };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : '';
    return {
      ok: false,
      email,
      isMock: false,
      message: mapSupabaseErrorToKorean(errMsg),
    };
  }
}
