import { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  ChevronDown,
  ChevronRight,
  Coffee,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { RecruitmentPost, RoleCategory } from '../types';

export type SortOption = '최신순' | '마감임박순' | '신뢰지수순';

interface HomeFeedScreenProps {
  posts: RecruitmentPost[];
  isLoading: boolean;
  selectedCategory: RoleCategory;
  sortBy: SortOption;
  onChangeCategory: (category: RoleCategory) => void;
  onChangeSortBy: (sort: SortOption) => void;
  onSelectPost: (post: RecruitmentPost) => void;
  onGoToCreate: () => void;
}

const FILTER_CATEGORIES: RoleCategory[] = [
  '전체',
  '마케팅/기획',
  '디자인',
  '영상/숏폼',
  '웹/앱 개발',
];

export default function HomeFeedScreen({
  posts,
  isLoading,
  selectedCategory,
  sortBy,
  onChangeCategory,
  onChangeSortBy,
  onSelectPost,
  onGoToCreate,
}: HomeFeedScreenProps) {
  const [onlyBeginner, setOnlyBeginner] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (onlyBeginner && !post.beginnerFriendly) return false;
      if (q) {
        const hay = `${post.title} ${post.contestName || ''} ${post.leaderDepartment} ${
          post.meetingPlace
        } ${post.roles.map((r) => r.label).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, onlyBeginner, searchQuery]);

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7FB] min-h-0">
      {/* Top Header */}
      <header className="bg-white px-4 pt-3.5 pb-3 border-b border-[#EEF2F7] shrink-0 relative z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-[20px] font-extrabold text-[#111827] tracking-tight whitespace-nowrap">
              인하크루
            </h1>
            <span className="inline-flex items-center gap-1 bg-[#EBF2FE] text-[#1D4ED8] text-[11px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
              <BadgeCheck className="w-3.5 h-3.5 text-[#1D63ED]" />
              인하공전 본교 인증
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="공고 검색"
              onClick={() => {
                setShowSearch((prev) => !prev);
                setShowNotifications(false);
              }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#1E293B] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="알림 보기"
              onClick={() => {
                setShowNotifications((prev) => !prev);
                setShowSearch(false);
              }}
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#1E293B] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <Bell className="w-[19px] h-[19px]" strokeWidth={2} />
              <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#F59E0B] ring-2 ring-white" />
            </button>
          </div>
        </div>

        {/* Inline Search Input */}
        {showSearch && (
          <div className="mt-2.5 flex items-center gap-2 bg-[#F1F5F9] rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-[#64748B] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="공모전, 포지션, 스터디룸 검색..."
              autoFocus
              className="flex-1 bg-transparent text-[13px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[#64748B] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Notification Popover */}
        {showNotifications && (
          <div className="absolute right-4 top-14 w-[290px] bg-white rounded-2xl border border-[#E2E8F0] shadow-xl p-3.5 z-40">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-bold text-[#111827]">새 매칭 알림</span>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="text-[11.5px] text-[#64748B] hover:text-[#111827] cursor-pointer"
              >
                닫기
              </button>
            </div>
            <div className="space-y-2 text-[12px]">
              <div className="p-2.5 rounded-xl bg-[#F5F8FF] text-[#1E293B]">
                <p className="font-semibold text-[#1D63ED]">이수진님이 킥오프 미팅을 제안했어요</p>
                <p className="text-[#64748B] mt-0.5">수요일 14:00 · 도서관 스터디룸 3호</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#F8FAFC] text-[#334155]">
                <p className="font-semibold">ESG 숏폼·앱 공모전 마감 D-2</p>
                <p className="text-[#64748B] mt-0.5">마지막 1자리 포지션 지원자가 늘고 있어요.</p>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Scrollable Feed */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-5 space-y-3.5">
        {/* Insight Banner */}
        <div className="bg-[#E4EEFE] rounded-2xl p-4">
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-[18px] h-[18px] text-[#1D63ED] shrink-0 mt-0.5" />
            <p className="text-[13px] leading-[1.5] text-[#1E293B]">
              이번 주 매칭된 팀원의 <strong className="font-extrabold text-[#111827]">64%</strong>가
              첫 공모전 도전자예요! 1학년·복학생도 부담 없이 시작하세요
            </p>
          </div>
          <div className="flex justify-end mt-2">
            <button
              type="button"
              onClick={() => setOnlyBeginner((prev) => !prev)}
              className="inline-flex items-center gap-0.5 text-[12.5px] font-bold text-[#1D4ED8] hover:text-[#1E3A8A] cursor-pointer"
            >
              <span>{onlyBeginner ? '전체 공고 다시 보기' : '입문자 추천 보기'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Row + Right Sort Control */}
        <div className="relative flex items-center gap-2">
          <div className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar pr-1">
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onChangeCategory(category)}
                  className={`px-3.5 py-2 rounded-full text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D63ED] text-white shadow-sm'
                      : 'bg-white text-[#475569] border border-[#E6EBF3] hover:border-[#CBD5E1]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setShowSortMenu((prev) => !prev)}
              className="inline-flex items-center gap-1 bg-white border border-[#DCE3EE] rounded-full px-3 py-2 text-[12px] font-bold text-[#111827] whitespace-nowrap shadow-xs cursor-pointer"
            >
              <span>{sortBy}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#475569]" />
            </button>

            {showSortMenu && (
              <div className="absolute right-0 top-10 w-32 bg-white rounded-xl border border-[#E2E8F0] shadow-lg py-1 z-30">
                {(['최신순', '마감임박순', '신뢰지수순'] as SortOption[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      onChangeSortBy(option);
                      setShowSortMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-[12px] cursor-pointer ${
                      sortBy === option
                        ? 'font-bold text-[#1D63ED] bg-[#F5F8FF]'
                        : 'text-[#334155] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Active Beginner Badge Indicator if toggled */}
        {onlyBeginner && (
          <div className="flex items-center justify-between bg-[#EBF2FE] rounded-xl px-3 py-2 text-[12px] text-[#1D4ED8]">
            <span className="font-semibold">첫 공모전 입문자 환영 공고만 표시 중</span>
            <button
              type="button"
              onClick={() => setOnlyBeginner(false)}
              className="font-bold underline cursor-pointer"
            >
              해제
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="space-y-3.5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 space-y-3 animate-pulse"
              >
                <div className="flex justify-between">
                  <div className="h-5 w-20 rounded-full bg-[#E2E8F0]" />
                  <div className="h-4 w-24 rounded-full bg-[#E2E8F0]" />
                </div>
                <div className="h-5 w-4/5 rounded-lg bg-[#E2E8F0]" />
                <div className="flex gap-2">
                  <div className="h-6 w-24 rounded-full bg-[#F1F5F9]" />
                  <div className="h-6 w-20 rounded-full bg-[#F1F5F9]" />
                </div>
              </div>
            ))}
          </div>
        ) : visiblePosts.length === 0 ? (
          <div className="bg-white rounded-[20px] border border-[#E6EBF3] p-8 text-center space-y-3">
            <p className="text-[14px] font-bold text-[#1E293B]">
              {selectedCategory === '전체'
                ? '등록된 모집글이 아직 없어요'
                : `'${selectedCategory}' 카테고리의 모집글이 없어요`}
            </p>
            <p className="text-[12.5px] text-[#64748B]">
              지금 첫 팀원 모집글을 등록해 인하공전 크루를 모아보세요.
            </p>
            <button
              type="button"
              onClick={onGoToCreate}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#1D63ED] text-white text-[13px] font-bold cursor-pointer"
            >
              + 모집글 등록하기
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {visiblePosts.map((post) => {
              const isCafe = post.meetingPlace.includes('카페');
              return (
                <article
                  key={post.id}
                  onClick={() => onSelectPost(post)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectPost(post);
                    }
                  }}
                  className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:border-[#BFD3FA] active:scale-[0.99] transition-all cursor-pointer"
                >
                  {/* Optional Poster Thumbnail */}
                  {post.posterUrl && (
                    <div className="mb-3 rounded-xl overflow-hidden bg-[#F1F5F9] h-32">
                      <img
                        src={post.posterUrl}
                        alt={post.contestName || post.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Top D-Day + Contest/Reward Row */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="bg-[#F5A623] text-[#111827] text-[11px] font-extrabold px-2.5 py-1 rounded-full tabular-nums whitespace-nowrap shrink-0">
                      {post.dDayText}
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#1D63ED] tabular-nums truncate text-right">
                      {post.contestName || post.rewardText}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-[16px] leading-[1.38] font-extrabold text-[#111827] tracking-tight whitespace-pre-line mb-3">
                    {post.title}
                  </h2>

                  {/* Role Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    {post.roles.map((role) => (
                      <span
                        key={role.label}
                        className="bg-[#F1F5F9] text-[#1E293B] text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap"
                      >
                        {role.label}
                      </span>
                    ))}
                    {post.beginnerFriendly && (
                      <span className="bg-[#EBF2FE] text-[#1D4ED8] text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                        입문자 환영
                      </span>
                    )}
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-[12.5px] text-[#475569] mb-3.5">
                    {isCafe ? (
                      <Coffee className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                    ) : (
                      <MapPin className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                    )}
                    <span>
                      {post.meetingPlace} · {post.meetingFrequency}
                    </span>
                  </div>

                  {/* Footer Hairline + Leader Trust Info */}
                  <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                    <p className="text-[12px] text-[#64748B] leading-snug">
                      {post.leaderName} · {post.leaderDepartment} · 신뢰지수{' '}
                      <strong className="font-bold text-[#111827] tabular-nums">
                        {post.leaderTrustScore}%
                      </strong>
                    </p>
                    {post.lastSlotText && (
                      <span className="bg-[#FEF3C7] text-[#854D0E] text-[11px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
                        {post.lastSlotText}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
