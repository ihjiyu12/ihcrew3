import { useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { insertTeamPost } from '../lib/supabase';
import type { RecruitmentPost, RoleCategory } from '../types';

interface CreatePostScreenProps {
  leaderName: string;
  leaderDept: string;
  onClose: () => void;
  onSaveDraft: () => void;
  onCreated: (newPost: RecruitmentPost) => void;
}

type CreatableRole = Exclude<RoleCategory, '전체'>;

const ROLE_OPTIONS: { key: CreatableRole; label: string }[] = [
  { key: '마케팅/기획', label: '마케팅/기획' },
  { key: '디자인', label: '디자인' },
  { key: '영상/숏폼', label: '영상/숏폼 편집' },
  { key: '웹/앱 개발', label: '웹/앱 개발' },
];

const ZONE_OPTIONS = [
  '도서관 그룹스터디룸',
  '학생회관 로비',
  '인하대 후문 카페',
  '7호관 라운지',
  '온라인 줌',
];

export default function CreatePostScreen({
  leaderName,
  leaderDept,
  onClose,
  onSaveDraft,
  onCreated,
}: CreatePostScreenProps) {
  const [contestName, setContestName] = useState('');
  const [postTitle, setPostTitle] = useState('');
  const [deadline, setDeadline] = useState('2026-12-20 (D-14)');
  const [reward, setReward] = useState('3,000,000원');
  const [posterUrl, setPosterUrl] = useState('');

  const [selectedRoles, setSelectedRoles] = useState<Record<CreatableRole, number>>({
    '마케팅/기획': 0,
    디자인: 1,
    '영상/숏폼': 0,
    '웹/앱 개발': 1,
  });

  const [beginnerFriendly, setBeginnerFriendly] = useState(true);
  const [frequency, setFrequency] = useState<'주 1회' | '주 2회' | '주 3회'>('주 2회');
  const [selectedZones, setSelectedZones] = useState<string[]>([
    '도서관 그룹스터디룸',
    '인하대 후문 카페',
  ]);
  const [autoSyncTimetable, setAutoSyncTimetable] = useState(true);
  const [pledgeRoleSplit, setPledgeRoleSplit] = useState(true);
  const [pledgeAdvanceNotice, setPledgeAdvanceNotice] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleRole = (role: CreatableRole) => {
    setSelectedRoles((prev) => ({
      ...prev,
      [role]: prev[role] > 0 ? 0 : 1,
    }));
  };

  const adjustRoleCount = (role: CreatableRole, delta: number) => {
    setSelectedRoles((prev) => {
      const next = Math.max(1, Math.min(5, prev[role] + delta));
      return { ...prev, [role]: next };
    });
  };

  const toggleZone = (zone: string) => {
    setSelectedZones((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
  };

  const cycleFrequency = () => {
    setFrequency((prev) =>
      prev === '주 1회' ? '주 2회' : prev === '주 2회' ? '주 3회' : '주 1회'
    );
  };

  const activeRoles = ROLE_OPTIONS.filter((r) => selectedRoles[r.key] > 0);
  const progressPercent =
    45 +
    (contestName.trim() ? 25 : 0) +
    (activeRoles.length > 0 ? 15 : 0) +
    (pledgeRoleSplit && pledgeAdvanceNotice ? 15 : 0);

  const handleSubmit = async () => {
    if (isSubmitting) return;

    if (!contestName.trim()) {
      setErrorMsg('공모전 / 대외활동명을 입력해 주세요.');
      return;
    }
    if (activeRoles.length === 0) {
      setErrorMsg('최소 1개 이상의 모집 포지션을 선택해 주세요.');
      return;
    }
    if (!pledgeRoleSplit || !pledgeAdvanceNotice) {
      setErrorMsg('무임승차 방지 서약 두 항목에 모두 동의해 주세요.');
      return;
    }

    const dMatch = deadline.match(/D\s*-\s*(\d+)/i);
    const dDayNumber = dMatch ? Number(dMatch[1]) : 14;
    const ddayBadge = dDayNumber <= 3 ? `D-${dDayNumber} 마감임박` : `D-${dDayNumber}`;

    const finalTitle =
      postTitle.trim() || `${contestName.trim()} 팀원 모집`;
    const finalContest = reward.trim()
      ? `${contestName.trim()} · ${reward.trim()}`
      : contestName.trim();
    const categoryText = activeRoles.map((r) => r.key).join(', ');
    const positionsStatus = activeRoles
      .map((r) => `${r.label} ${selectedRoles[r.key]}명`)
      .join(' · ');
    const meetingZone = `${selectedZones[0] || '도서관 그룹스터디룸'} · ${frequency}`;

    setIsSubmitting(true);
    setErrorMsg(null);

    const { post, error } = await insertTeamPost({
      title: finalTitle,
      contest_name: finalContest,
      category: categoryText,
      positions_status: positionsStatus,
      leader_name: leaderName,
      leader_dept: leaderDept,
      meeting_zone: meetingZone,
      dday_badge: ddayBadge,
      poster_url: posterUrl.trim() || null,
    });

    setIsSubmitting(false);

    if (error || !post) {
      setErrorMsg(
        `모집글 등록에 실패했습니다: ${error || '잠시 후 다시 시도해 주세요.'}`
      );
      return;
    }

    onCreated(post);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7FB] min-h-0">
      {/* Top Bar */}
      <header className="bg-white px-3.5 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-extrabold text-[#111827] tracking-tight">
            팀원 모집글 등록
          </h1>
        </div>
        <button
          type="button"
          onClick={onSaveDraft}
          className="px-2.5 py-1.5 rounded-lg text-[13px] font-semibold text-[#64748B] hover:text-[#111827] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
        >
          임시저장
        </button>
      </header>

      {/* Progress Line */}
      <div className="h-[3px] w-full bg-[#E2E8F0] shrink-0">
        <div
          className="h-full bg-[#1D63ED] transition-all duration-300"
          style={{ width: `${Math.min(100, progressPercent)}%` }}
        />
      </div>

      {/* Scrollable Form Cards */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-5 space-y-3.5">
        {/* Card 1: Activity Basic Info */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3">
          <h2 className="text-[15px] font-extrabold text-[#111827]">활동 기본 정보</h2>

          <div>
            <label
              htmlFor="contest-name"
              className="block text-[12.5px] font-bold text-[#1E293B] mb-1.5"
            >
              공모전 / 대외활동명
            </label>
            <input
              id="contest-name"
              type="text"
              value={contestName}
              onChange={(e) => setContestName(e.target.value)}
              placeholder="예: 인천 청년 디지털 콘텐츠 공모전"
              className="w-full px-3.5 py-3 rounded-xl border border-[#DCE3EE] bg-white text-[13.5px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D63ED] focus:ring-2 focus:ring-[#1D63ED]/15"
            />
          </div>

          <div>
            <label
              htmlFor="post-title"
              className="block text-[12.5px] font-bold text-[#1E293B] mb-1.5"
            >
              모집글 제목 (미입력 시 공모전명으로 자동 생성)
            </label>
            <input
              id="post-title"
              type="text"
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              placeholder="예: 인천 청년 디지털 콘텐츠 공모전 팀원 모집"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3EE] bg-white text-[13px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D63ED]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="post-deadline"
                className="block text-[12.5px] font-bold text-[#1E293B] mb-1.5"
              >
                마감일
              </label>
              <input
                id="post-deadline"
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#DCE3EE] bg-white text-[12.5px] font-semibold text-[#111827] tabular-nums focus:outline-none focus:border-[#1D63ED]"
              />
            </div>
            <div>
              <label
                htmlFor="post-reward"
                className="block text-[12.5px] font-bold text-[#1E293B] mb-1.5"
              >
                총 상금
              </label>
              <input
                id="post-reward"
                type="text"
                value={reward}
                onChange={(e) => setReward(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#DCE3EE] bg-white text-[12.5px] font-semibold text-[#111827] tabular-nums focus:outline-none focus:border-[#1D63ED]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="poster-url"
              className="block text-[12px] font-bold text-[#475569] mb-1.5"
            >
              포스터 이미지 URL (선택)
            </label>
            <input
              id="poster-url"
              type="url"
              value={posterUrl}
              onChange={(e) => setPosterUrl(e.target.value)}
              placeholder="https://... (선택 입력)"
              className="w-full px-3 py-2 rounded-xl border border-[#DCE3EE] bg-white text-[12.5px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D63ED]"
            />
          </div>
        </section>

        {/* Card 2: Positions & Headcount */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <h2 className="text-[15px] font-extrabold text-[#111827] mb-3">모집 포지션 및 인원</h2>

          <div className="flex flex-wrap gap-2 mb-3.5">
            {ROLE_OPTIONS.map((role) => {
              const active = selectedRoles[role.key] > 0;
              return (
                <button
                  key={role.key}
                  type="button"
                  onClick={() => toggleRole(role.key)}
                  className={`px-3.5 py-2 rounded-full text-[12.5px] font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D63ED] text-white'
                      : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {role.label}
                </button>
              );
            })}
          </div>

          {activeRoles.length > 0 && (
            <div className="bg-[#F8FAFC] rounded-2xl border border-[#EEF2F7] divide-y divide-[#EEF2F7] px-3.5 mb-3.5">
              {activeRoles.map((role) => (
                <div
                  key={role.key}
                  className="py-2.5 flex items-center justify-between"
                >
                  <span className="text-[13.5px] font-bold text-[#111827]">{role.label}</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label={`${role.label} 인원 감소`}
                      onClick={() => adjustRoleCount(role.key, -1)}
                      className="w-7 h-7 rounded-full border border-[#CBD5E1] bg-white flex items-center justify-center text-[#334155] hover:border-[#1D63ED] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[14px] font-extrabold text-[#111827] w-4 text-center tabular-nums">
                      {selectedRoles[role.key]}
                    </span>
                    <button
                      type="button"
                      aria-label={`${role.label} 인원 증가`}
                      onClick={() => adjustRoleCount(role.key, 1)}
                      className="w-7 h-7 rounded-full border border-[#CBD5E1] bg-white flex items-center justify-center text-[#334155] hover:border-[#1D63ED] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-[13.5px] font-bold text-[#111827]">첫 공모전 입문자 환영</span>
            <button
              type="button"
              role="switch"
              aria-checked={beginnerFriendly}
              onClick={() => setBeginnerFriendly((prev) => !prev)}
              className={`w-12 h-7 rounded-full p-0.5 transition-colors cursor-pointer ${
                beginnerFriendly ? 'bg-[#1D63ED]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`block w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                  beginnerFriendly ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Card 3: Campus Meeting Zones & Free-Time Sync */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[15px] font-extrabold text-[#111827]">
              캠퍼스 미팅 구역 & 공강 연동
            </h2>
            <button
              type="button"
              onClick={cycleFrequency}
              className="bg-[#E6EEFE] text-[#1D4ED8] text-[12px] font-bold px-2.5 py-1 rounded-full cursor-pointer"
            >
              {frequency}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-3.5">
            {ZONE_OPTIONS.map((zone) => {
              const active = selectedZones.includes(zone);
              return (
                <button
                  key={zone}
                  type="button"
                  onClick={() => toggleZone(zone)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D63ED] text-white'
                      : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {zone}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
            <span className="text-[13px] font-bold text-[#111827]">
              내 수업 공강 시간표 자동 불러오기
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={autoSyncTimetable}
              onClick={() => setAutoSyncTimetable((prev) => !prev)}
              className={`w-12 h-7 rounded-full p-0.5 transition-colors cursor-pointer ${
                autoSyncTimetable ? 'bg-[#1D63ED]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`block w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
                  autoSyncTimetable ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Card 4: Free-Riding Prevention Pledge */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-5 h-5 text-[#1D63ED]" />
            <h2 className="text-[15px] font-extrabold text-[#111827]">무임승차 방지 서약</h2>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setPledgeRoleSplit((prev) => !prev)}
              className="w-full flex items-start gap-2.5 text-left cursor-pointer"
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  pledgeRoleSplit
                    ? 'bg-[#1D63ED] text-white'
                    : 'border-2 border-[#CBD5E1] bg-white'
                }`}
              >
                {pledgeRoleSplit && <Check className="w-3 h-3" strokeWidth={3} />}
              </span>
              <span className="text-[12.5px] leading-[1.45] text-[#334155]">
                첫 킥오프 미팅에서 역할 분담표 작성 및 피어 리뷰 적용에 동의합니다
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPledgeAdvanceNotice((prev) => !prev)}
              className="w-full flex items-start gap-2.5 text-left cursor-pointer"
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  pledgeAdvanceNotice
                    ? 'bg-[#1D63ED] text-white'
                    : 'border-2 border-[#CBD5E1] bg-white'
                }`}
              >
                {pledgeAdvanceNotice && <Check className="w-3 h-3" strokeWidth={3} />}
              </span>
              <span className="text-[12.5px] leading-[1.45] text-[#334155]">
                중도 이탈 시 최소 48시간 전 팀원에게 사전 고지합니다
              </span>
            </button>
          </div>
        </section>

        {errorMsg && (
          <p className="text-[12.5px] font-semibold text-[#DC2626] px-1">{errorMsg}</p>
        )}

        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => void handleSubmit()}
          className="w-full h-[52px] rounded-2xl bg-[#1D63ED] hover:bg-[#1654D1] active:scale-[0.99] text-white text-[15px] font-bold shadow-[0_6px_16px_rgba(29,99,237,0.28)] transition-all cursor-pointer disabled:opacity-60"
        >
          {isSubmitting ? 'team_posts에 등록 중...' : '모집글 등록하고 추천 팀원 받기'}
        </button>
      </div>
    </div>
  );
}
