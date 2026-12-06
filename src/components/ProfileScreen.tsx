import { useState } from 'react';
import {
  BadgeCheck,
  ChevronRight,
  Code2,
  FileText,
  IdCard,
  LogOut,
  Plus,
  RefreshCw,
  X,
} from 'lucide-react';
import type { PortfolioLink, StudentProfile } from '../types';

interface ProfileScreenProps {
  profile: StudentProfile;
  authEmail: string;
  onAddPortfolio: (link: PortfolioLink) => void;
  onSyncTimetable: () => void;
  onSignOut: () => void;
  onNotify: (msg: string) => void;
}

export default function ProfileScreen({
  profile,
  authEmail,
  onAddPortfolio,
  onSyncTimetable,
  onSignOut,
  onNotify,
}: ProfileScreenProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newKind, setNewKind] = useState<'doc' | 'code'>('doc');

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showTimetableModal, setShowTimetableModal] = useState(false);

  const handleSavePortfolio = () => {
    if (!newTitle.trim() || !newUrl.trim()) return;
    onAddPortfolio({
      id: `pf-${Date.now()}`,
      title: newTitle.trim(),
      url: newUrl.trim().replace(/^https?:\/\//, ''),
      kind: newKind,
    });
    setNewTitle('');
    setNewUrl('');
    setShowAddModal(false);
  };

  const initialChar = profile.name.slice(0, 1);

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7FB] min-h-0 relative">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-5 space-y-3.5">
        {/* Card 1: Profile Identity */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-start gap-3.5 mb-3">
            <div className="w-14 h-14 rounded-full bg-[#1D63ED] text-white text-[21px] font-extrabold flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(29,99,237,0.22)]">
              {initialChar}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center flex-wrap gap-1.5">
                <h1 className="text-[18px] font-extrabold text-[#111827] tracking-tight">
                  {profile.name}
                </h1>
                <span className="inline-flex items-center gap-1 bg-[#EBF2FE] text-[#1D4ED8] text-[10.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#1D63ED] shrink-0" />
                  인하공전 재학생 인증 · @itc.ac.kr
                </span>
              </div>
              <p className="text-[12.5px] font-medium text-[#64748B] mt-1">
                {profile.department}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 mb-3">
            {profile.roles.map((role, idx) => (
              <span
                key={role}
                className={`px-3 py-1 rounded-full text-[11.5px] font-bold ${
                  idx === 0
                    ? 'bg-[#1D63ED] text-white'
                    : 'bg-[#F1F5F9] text-[#334155]'
                }`}
              >
                {role}
              </span>
            ))}
          </div>

          <p className="text-[13px] leading-[1.48] text-[#334155]">{profile.bio}</p>
        </section>

        {/* Card 2: Free-Riding Prevention Index */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-[15px] font-extrabold text-[#111827]">
              무임승차 방지 지수
            </h2>
            <span className="bg-[#F5A623] text-[#111827] text-[11px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap">
              상위 5% 크루
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 mb-2.5">
            <span className="text-[28px] font-extrabold text-[#1D63ED] tabular-nums leading-none">
              {profile.trustScore.toFixed(1)}
            </span>
            <span className="text-[13px] font-semibold text-[#64748B] tabular-nums">/ 100</span>
          </div>

          {/* Gradient Progress Bar */}
          <div className="h-2.5 w-full rounded-full bg-[#E2E8F0] overflow-hidden mb-3.5">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, profile.trustScore)}%`,
                background: 'linear-gradient(90deg, #1D63ED 0%, #3B82F6 45%, #F5A623 100%)',
              }}
            />
          </div>

          {/* 3-Column Metrics */}
          <div className="bg-[#F8FAFC] rounded-2xl border border-[#EEF2F7] py-3 px-2 grid grid-cols-3 divide-x divide-[#E2E8F0] text-center mb-3.5">
            <div>
              <p className="text-[11px] font-medium text-[#64748B] mb-1">프로젝트 완주</p>
              <p className="text-[14.5px] font-extrabold text-[#111827] tabular-nums">
                {profile.completedCount}회
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#64748B] mb-1">중도 이탈</p>
              <p className="text-[14.5px] font-extrabold text-[#1D63ED] tabular-nums">
                {profile.dropoutCount}회
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#64748B] mb-1">평균 응답</p>
              <p className="text-[14.5px] font-extrabold text-[#111827] tabular-nums">
                {profile.avgResponseMinutes}분
              </p>
            </div>
          </div>

          {/* Peer Review Praise Tags */}
          <div className="flex flex-wrap gap-1.5">
            {profile.praiseTags.map((tag) => (
              <span
                key={tag.label}
                className="inline-flex items-center gap-1 bg-[#F1F5F9] text-[#1E293B] text-[11.5px] font-bold px-2.5 py-1 rounded-full tabular-nums"
              >
                <span>{tag.emoji}</span>
                <span>
                  {tag.label} ({tag.count})
                </span>
              </span>
            ))}
          </div>
        </section>

        {/* Section 3: Portfolio Cards */}
        <div>
          <div className="flex items-center justify-between px-0.5 mb-2.5">
            <h2 className="text-[15px] font-extrabold text-[#111827]">포트폴리오 카드</h2>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-0.5 text-[12.5px] font-bold text-[#1D63ED] hover:text-[#1552CD] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>링크 추가</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {profile.portfolios.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onNotify(`포트폴리오 링크(${item.url})를 확인했어요.`)
                }
                className="w-full bg-white rounded-2xl border border-[#E6EBF3] p-3.5 flex items-center justify-between gap-3 hover:border-[#BFD3FA] transition-colors cursor-pointer text-left shadow-[0_1px_4px_rgba(15,23,42,0.02)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] text-[#1E293B] flex items-center justify-center shrink-0">
                    {item.kind === 'code' ? (
                      <Code2 className="w-[18px] h-[18px]" />
                    ) : (
                      <FileText className="w-[18px] h-[18px]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-extrabold text-[#111827] truncate">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-[#64748B] truncate mt-0.5">{item.url}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Section 4: Timetable Sync & Student Auth Management */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] divide-y divide-[#F1F5F9] shadow-[0_2px_10px_rgba(15,23,42,0.03)] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTimetableModal(true)}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <RefreshCw className="w-[18px] h-[18px] text-[#1D63ED]" />
              <span className="text-[13.5px] font-bold text-[#111827]">
                내 공강 시간표 업데이트 (수업 동기화)
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>

          <button
            type="button"
            onClick={() => setShowAuthModal(true)}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3">
              <IdCard className="w-[18px] h-[18px] text-[#1D63ED]" />
              <span className="text-[13.5px] font-bold text-[#111827]">
                재학생 인증 정보 관리
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
          </button>
        </section>
      </div>

      {/* Add Portfolio Link Modal */}
      {showAddModal && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end justify-center">
          <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-extrabold text-[#111827]">
                포트폴리오 링크 추가
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setNewKind('doc')}
                className={`py-2 rounded-xl text-[12.5px] font-bold border cursor-pointer ${
                  newKind === 'doc'
                    ? 'border-[#1D63ED] bg-[#EFF6FF] text-[#1D63ED]'
                    : 'border-[#E2E8F0] text-[#475569]'
                }`}
              >
                노션 · PDF 문서
              </button>
              <button
                type="button"
                onClick={() => setNewKind('code')}
                className={`py-2 rounded-xl text-[12.5px] font-bold border cursor-pointer ${
                  newKind === 'code'
                    ? 'border-[#1D63ED] bg-[#EFF6FF] text-[#1D63ED]'
                    : 'border-[#E2E8F0] text-[#475569]'
                }`}
              >
                GitHub · 개발 링크
              </button>
            </div>

            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="제목 (예: 2026 캡스톤 프로젝트 발표자료)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3EE] text-[13px] focus:outline-none focus:border-[#1D63ED]"
            />
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="URL (예: notion.so/my-portfolio)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE3EE] text-[13px] focus:outline-none focus:border-[#1D63ED]"
            />
            <button
              type="button"
              onClick={handleSavePortfolio}
              className="w-full h-11 rounded-xl bg-[#1D63ED] text-white text-[14px] font-bold cursor-pointer"
            >
              카드 저장하기
            </button>
          </div>
        </div>
      )}

      {/* Timetable Sync Modal */}
      {showTimetableModal && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end justify-center">
          <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-extrabold text-[#111827]">
                수업 시간표 동기화
              </h3>
              <button
                type="button"
                onClick={() => setShowTimetableModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[13px] text-[#475569] leading-relaxed">
              2026학년도 2학기 인하공업전문대학 수강신청 시간표를 불러와 팀원들과 공강 교집합을
              자동으로 계산해요.
            </p>
            <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E6EBF3] text-[12.5px] text-[#1E293B]">
              <p className="font-bold">주요 공강 시간</p>
              <p className="text-[#475569] mt-1">수요일 14:00~18:00 · 금요일 10:30~13:00</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onSyncTimetable();
                setShowTimetableModal(false);
              }}
              className="w-full h-11 rounded-xl bg-[#1D63ED] text-white text-[14px] font-bold cursor-pointer"
            >
              최신 시간표 지금 동기화하기
            </button>
          </div>
        </div>
      )}

      {/* Student Auth Info Modal */}
      {showAuthModal && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end justify-center">
          <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-extrabold text-[#111827]">
                재학생 인증 정보 관리
              </h3>
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-3.5 border border-[#E6EBF3] space-y-1.5 text-[12.5px]">
              <div className="flex justify-between">
                <span className="text-[#64748B]">인증된 웹메일</span>
                <span className="font-bold text-[#111827]">{authEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">학교 및 학과</span>
                <span className="font-bold text-[#111827]">인하공전 · {profile.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">인증 상태</span>
                <span className="font-bold text-[#1D63ED]">본교 재학생 인증 완료</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowAuthModal(false);
                onSignOut();
              }}
              className="w-full h-11 rounded-xl border border-[#FECACA] bg-[#FEF2F2] text-[#DC2626] text-[13.5px] font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>로그아웃 (온보딩 화면으로 돌아가기)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
