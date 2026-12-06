import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  Eye,
  Share2,
  Shield,
} from 'lucide-react';
import type { RecruitmentPost } from '../types';

interface RecruitmentDetailScreenProps {
  post: RecruitmentPost;
  isBookmarked: boolean;
  hasApplied: boolean;
  onBack: () => void;
  onToggleBookmark: (postId: string) => void;
  onShare: (post: RecruitmentPost) => void;
  onApply: (post: RecruitmentPost, selectedZone: string, selectedRole: string, intro: string) => void;
  onGoToChat: () => void;
}

export default function RecruitmentDetailScreen({
  post,
  isBookmarked,
  hasApplied,
  onBack,
  onToggleBookmark,
  onShare,
  onApply,
  onGoToChat,
}: RecruitmentDetailScreenProps) {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    post.preferredZones[0]?.id || 'lib'
  );
  const [selectedRoleIdx, setSelectedRoleIdx] = useState<number>(0);
  const [introText, setIntroText] = useState<string>('');

  const selectedZone =
    post.preferredZones.find((z) => z.id === selectedZoneId)?.name ||
    post.meetingPlace;
  const selectedRole = post.roles[selectedRoleIdx]?.label.replace(/\s+\d+명$/, '') || '웹/앱 개발';

  const handleSubmit = () => {
    if (hasApplied) {
      onGoToChat();
      return;
    }
    onApply(post, selectedZone, selectedRole, introText.trim());
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7FB] min-h-0">
      {/* Top App Bar */}
      <header className="bg-white px-3.5 py-3 border-b border-[#EEF2F7] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-extrabold text-[#111827] tracking-tight">
            모집 상세
          </h1>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onShare(post)}
            aria-label="공고 공유하기"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#1E293B] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            <Share2 className="w-[18px] h-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => onToggleBookmark(post.id)}
            aria-label={isBookmarked ? '북마크 해제' : '북마크 저장'}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#1E293B] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            <Bookmark
              className={`w-[18px] h-[18px] ${
                isBookmarked ? 'text-[#1D63ED] fill-[#1D63ED]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-4 space-y-3.5">
        {/* Card 1: Post Summary */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="bg-[#F5A623] text-[#111827] text-[11px] font-extrabold px-2.5 py-1 rounded-full tabular-nums">
              {post.dDayText}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#F1F5F9] text-[#475569] text-[11.5px] font-semibold px-2.5 py-1 rounded-full tabular-nums">
              <Eye className="w-3.5 h-3.5 text-[#1D63ED]" />
              현재 {post.viewingCount}명 열람 중
            </span>
          </div>

          <h2 className="text-[18px] leading-[1.38] font-extrabold text-[#111827] tracking-tight whitespace-pre-line mb-3.5">
            {post.title}
          </h2>

          <div className="bg-[#F8FAFC] rounded-2xl border border-[#EEF2F7] py-3 px-2 grid grid-cols-3 divide-x divide-[#E2E8F0] text-center">
            <div className="px-1">
              <p className="text-[11px] font-medium text-[#64748B] mb-1">총 상금</p>
              <p className="text-[13px] font-extrabold text-[#1D63ED] tabular-nums">
                {post.rewardText.replace(/^(상금|대상)\s*/, '')}
              </p>
            </div>
            <div className="px-1">
              <p className="text-[11px] font-medium text-[#64748B] mb-1">주간 일정</p>
              <p className="text-[12.5px] font-extrabold text-[#111827] tabular-nums">
                {post.weeklyHours}
              </p>
            </div>
            <div className="px-1">
              <p className="text-[11px] font-medium text-[#64748B] mb-1">예상 모임비</p>
              <p className="text-[12.5px] font-extrabold text-[#111827] tabular-nums">
                {post.estimatedCost}
              </p>
            </div>
          </div>
        </section>

        {/* Card 2: Leader Trust Profile & Team Status */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full bg-[#DBEAFE] text-[#1D63ED] text-[16px] font-extrabold flex items-center justify-center shrink-0">
                {post.leaderInitial}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[15px] font-extrabold text-[#111827]">
                    {post.leaderName}
                  </span>
                  <BadgeCheck className="w-4 h-4 text-[#1D63ED] shrink-0" />
                </div>
                <p className="text-[12px] text-[#64748B] leading-snug mt-0.5">
                  {post.leaderDepartment} · 재학생 인증
                </p>
              </div>
            </div>

            <div className="bg-[#FDF1CC] rounded-xl px-3 py-2 text-right shrink-0">
              <p className="text-[10.5px] font-bold text-[#784600] whitespace-nowrap">
                무임승차 방지 지수
              </p>
              <p className="text-[17px] font-extrabold text-[#784600] tabular-nums leading-tight mt-0.5">
                {post.leaderTrustScore}점
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {post.leaderTags.map((tag) => (
              <span
                key={tag}
                className="bg-[#F1F5F9] text-[#334155] text-[11.5px] font-semibold px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2 text-[12px]">
            <span className="text-[#64748B] font-medium shrink-0">현재 팀 현황</span>
            <p className="text-[#111827] font-bold text-right">
              {post.teamStatusSummary.confirmed.join(' · ')} ·{' '}
              <span className="text-[#1D63ED]">{post.teamStatusSummary.recruiting}</span>
            </p>
          </div>
        </section>

        {/* Card 3: Preferred Campus Meeting Zone */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <h3 className="text-[14px] font-extrabold text-[#111827] mb-3">
            선호하는 팀 미팅 구역을 선택해 주세요
          </h3>

          <div className="grid grid-cols-2 gap-2.5">
            {post.preferredZones.map((zone) => {
              const selected = zone.id === selectedZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`rounded-xl p-3 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-2 border-[#1D63ED] bg-[#F5F8FF]'
                      : 'border border-[#E6EBF3] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                  }`}
                >
                  <p
                    className={`text-[12.5px] font-bold truncate ${
                      selected ? 'text-[#1D63ED]' : 'text-[#111827]'
                    }`}
                  >
                    {zone.name}
                  </p>
                  <p className="text-[11.5px] text-[#64748B] mt-0.5 tabular-nums">
                    {zone.costLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Card 4: Position & Application Note */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[13.5px] font-extrabold text-[#111827]">지원 포지션</span>
            <div className="flex items-center gap-1.5 flex-wrap justify-end">
              {post.roles.map((r, idx) => {
                const roleName = r.label.replace(/\s+\d+명$/, '');
                const active = idx === selectedRoleIdx;
                return (
                  <button
                    key={r.label}
                    type="button"
                    onClick={() => setSelectedRoleIdx(idx)}
                    className={`px-3 py-1 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1D63ED] text-white'
                        : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    {roleName}
                  </button>
                );
              })}
            </div>
          </div>

          <label
            htmlFor="apply-intro"
            className="block text-[12.5px] font-bold text-[#111827] mb-2"
          >
            한 줄 각오
          </label>
          <input
            id="apply-intro"
            type="text"
            value={introText}
            onChange={(e) => setIntroText(e.target.value)}
            placeholder="간단한 자기소개나 사용 가능한 기술 스택을 적어주세요"
            className="w-full px-3.5 py-3 rounded-xl border border-[#DCE3EE] bg-white text-[13px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D63ED] focus:ring-2 focus:ring-[#1D63ED]/15 mb-3"
          />

          <div className="bg-[#F8FAFC] rounded-xl border border-[#EEF2F7] p-3 flex items-start gap-2.5">
            <Shield className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
            <p className="text-[11.5px] leading-[1.48] text-[#475569]">
              리더 승낙 전까지 연락처는 비공개이며, 첫 킥오프 후 48시간 이내 패널티 없이 철회할 수
              있어요.
            </p>
          </div>
        </section>
      </div>

      {/* Bottom Sticky Apply CTA */}
      <div className="bg-white/95 backdrop-blur-sm border-t border-[#EEF2F7] px-4 py-3 shrink-0">
        <button
          type="button"
          onClick={handleSubmit}
          className={`w-full h-12 rounded-2xl text-white text-[14.5px] font-bold flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(29,99,237,0.28)] active:scale-[0.99] transition-all cursor-pointer ${
            hasApplied ? 'bg-[#0F766E] hover:bg-[#0D665F]' : 'bg-[#1D63ED] hover:bg-[#1654D1]'
          }`}
        >
          {hasApplied ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>지원 완료 · 채팅 및 공강 시간 조율하기</span>
            </>
          ) : (
            <span>
              이 팀에 지원하기{post.lastSlotText ? ` (${post.lastSlotText})` : ''}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
