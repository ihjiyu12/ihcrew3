import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FolderOpen,
  Send,
  X,
} from 'lucide-react';
import { TIMETABLE_DAYS, TIMETABLE_ROWS } from '../data/mockData';
import type { ChatMessage } from '../types';

interface ChatSchedulerScreenProps {
  messages: ChatMessage[];
  onBack: () => void;
  onSendMessage: (text: string) => void;
  onConfirmMeeting: (timeLabel: string, placeLabel: string) => void;
}

const MEETING_LOCATIONS = [
  '도서관 스터디룸 3호',
  '학생회관 로비',
  '인하대 후문 카페',
  '온라인 줌',
];

export default function ChatSchedulerScreen({
  messages,
  onBack,
  onSendMessage,
  onConfirmMeeting,
}: ChatSchedulerScreenProps) {
  const [selectedSlot, setSelectedSlot] = useState<{ day: string; time: string }>({
    day: '수',
    time: '14:00',
  });
  const [selectedPlace, setSelectedPlace] = useState<string>('도서관 스터디룸 3호');
  const [inputText, setInputText] = useState('');
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);

  const handleSend = (textToSend?: string) => {
    const clean = (textToSend ?? inputText).trim();
    if (!clean) return;
    onSendMessage(clean);
    if (!textToSend) setInputText('');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7FB] min-h-0 relative">
      {/* Top Chat Header */}
      <header className="bg-white px-3.5 py-3 border-b border-[#EEF2F7] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-[#F1F5F9] transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-[14.5px] font-extrabold text-[#111827] truncate">
            이수진 · 산업디자인과 24학번
          </span>
          <BadgeCheck className="w-4 h-4 text-[#1D63ED] shrink-0" />
        </div>

        <span className="bg-[#F5A623] text-[#111827] text-[11px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 tabular-nums">
          신뢰지수 97%
        </span>
      </header>

      {/* Context Sub-bar */}
      <div className="bg-[#F8FAFC] px-4 py-2 border-b border-[#EEF2F7] flex items-center gap-2 shrink-0">
        <span className="bg-[#FDE68A] text-[#784600] text-[10.5px] font-extrabold px-2 py-0.5 rounded-full tabular-nums">
          D-2
        </span>
        <span className="text-[12px] font-semibold text-[#475569] truncate">
          ESG 숏폼·앱 공모전 · 디자인 포지션 지원
        </span>
      </div>

      {/* Chat & Timetable Stream */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-3 space-y-3">
        {/* Initial Message + Attachment */}
        {messages.map((msg) => {
          if (msg.sender === 'me') {
            return (
              <div key={msg.id} className="flex flex-col items-end">
                {msg.meetingProposal ? (
                  <div className="max-w-[85%] bg-[#1D63ED] text-white rounded-2xl rounded-br-sm px-4 py-3 shadow-xs">
                    <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#DBEAFE] mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>킥오프 미팅 확정 제안</span>
                    </div>
                    <p className="text-[13.5px] font-bold">{msg.meetingProposal.timeLabel}</p>
                    <p className="text-[12.5px] text-[#EFF6FF] mt-0.5">
                      장소: {msg.meetingProposal.placeLabel}
                    </p>
                  </div>
                ) : (
                  <div className="max-w-[82%] bg-[#1D63ED] text-white rounded-2xl rounded-br-sm px-3.5 py-2.5 text-[13px] leading-[1.48] shadow-xs">
                    {msg.text}
                  </div>
                )}
                <span className="text-[10.5px] text-[#94A3B8] mt-1">{msg.time}</span>
              </div>
            );
          }

          return (
            <div key={msg.id} className="space-y-2">
              <div className="max-w-[90%] bg-white rounded-2xl rounded-tl-sm border border-[#E6EBF3] px-3.5 py-3 text-[13px] leading-[1.5] text-[#1E293B] shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
                {msg.text}
              </div>

              {msg.attachment && (
                <button
                  type="button"
                  onClick={() => setShowPortfolioModal(true)}
                  className="w-[92%] bg-white rounded-2xl border border-[#E6EBF3] px-3.5 py-3 flex items-center justify-between hover:border-[#BFD3FA] transition-colors cursor-pointer shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FolderOpen className="w-4 h-4 text-[#1D63ED] shrink-0" />
                    <span className="text-[12.5px] font-bold text-[#111827] truncate">
                      {msg.attachment.title}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#1D63ED] shrink-0" />
                </button>
              )}
            </div>
          );
        })}

        {/* Free-Time Intersection Scheduler Card */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#1D63ED]" />
              <span className="bg-[#1D63ED] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                공강 교집합 TOP 추천
              </span>
            </div>
            <span className="text-[12px] font-semibold text-[#64748B]">나 + 이수진님</span>
          </div>

          <p className="text-[12px] font-semibold text-[#475569] mb-3">
            시간표 분석 완료 ·{' '}
            <span className="text-[#111827] font-bold">
              {selectedSlot.day}요일 {selectedSlot.time} 전원 공강 최적
            </span>
          </p>

          {/* Timetable Grid */}
          <div className="rounded-xl border border-[#E6EBF3] overflow-hidden mb-3.5">
            <table className="w-full text-center border-collapse table-fixed">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E6EBF3] text-[11.5px] font-bold text-[#475569]">
                  <th className="py-2 font-semibold w-12">시간</th>
                  {TIMETABLE_DAYS.map((day) => (
                    <th
                      key={day}
                      className={`py-2 ${
                        day === '금'
                          ? 'text-[#1D63ED]'
                          : day === selectedSlot.day
                          ? 'text-[#111827] font-extrabold'
                          : ''
                      }`}
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7] text-[11px]">
                {TIMETABLE_ROWS.map((row) => (
                  <tr key={row.timeSlot}>
                    <td className="py-2.5 text-[#475569] font-medium tabular-nums bg-white">
                      {row.timeSlot}
                    </td>
                    {row.cells.map((cell) => {
                      const slotTime =
                        cell.label === '11:00'
                          ? '11:00'
                          : row.timeSlot === '14~16'
                          ? '14:00'
                          : '16:30';
                      const isSelected =
                        selectedSlot.day === cell.day && selectedSlot.time === slotTime;

                      if (cell.status === '수업') {
                        return (
                          <td key={cell.day} className="p-1">
                            <span className="block py-1.5 rounded-lg bg-[#E9EEF5] text-[#475569] font-semibold">
                              수업
                            </span>
                          </td>
                        );
                      }

                      if (cell.status === '최적' || cell.status === '가능') {
                        return (
                          <td key={cell.day} className="p-1">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedSlot({ day: cell.day, time: slotTime })
                              }
                              className={`w-full py-1.5 rounded-lg font-extrabold tabular-nums transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#F5A623] text-[#111827] ring-2 ring-[#F5A623]/40'
                                  : 'bg-[#DBEAFE] text-[#1D4ED8] hover:bg-[#BFDBFE]'
                              }`}
                            >
                              {cell.label}
                            </button>
                          </td>
                        );
                      }

                      return (
                        <td key={cell.day} className="p-1">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedSlot({ day: cell.day, time: slotTime })
                            }
                            className={`w-full py-1.5 rounded-lg text-[10.5px] font-semibold transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#F5A623] text-[#111827] font-extrabold'
                                : 'text-transparent hover:bg-[#EFF6FF] hover:text-[#1D63ED]'
                            }`}
                          >
                            {isSelected ? '선택' : '가능'}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Meeting Place Selector */}
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {MEETING_LOCATIONS.map((place) => {
              const active = selectedPlace === place;
              return (
                <button
                  key={place}
                  type="button"
                  onClick={() => setSelectedPlace(place)}
                  className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D63ED] text-white'
                      : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {place}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              onConfirmMeeting(`${selectedSlot.day} ${selectedSlot.time}`, selectedPlace)
            }
            className="w-full h-11 rounded-xl bg-[#1D63ED] hover:bg-[#1654D1] active:scale-[0.99] text-white text-[13.5px] font-bold transition-all cursor-pointer shadow-sm"
          >
            {selectedSlot.day} {selectedSlot.time} 킥오프 미팅 확정 제안 보내기
          </button>
        </section>
      </div>

      {/* Quick Replies + Input Bar */}
      <div className="bg-white border-t border-[#EEF2F7] px-3.5 pt-2.5 pb-3 shrink-0 space-y-2">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {['공강 시간 확인했어요!', '도서관 스터디룸 어때요?'].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => handleSend(quick)}
              className="px-3 py-1.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#1E293B] text-[12px] font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              {quick}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="메시지를 입력하세요..."
            className="flex-1 h-10 px-4 rounded-full border border-[#DCE3EE] bg-white text-[13px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D63ED]"
          />
          <button
            type="submit"
            aria-label="메시지 전송"
            className="w-10 h-10 rounded-full bg-[#1D63ED] hover:bg-[#1654D1] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4 -ml-0.5" />
          </button>
        </form>
      </div>

      {/* Portfolio Preview Modal */}
      {showPortfolioModal && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end justify-center">
          <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-extrabold text-[#111827]">
                이수진님 포트폴리오 요약
              </h3>
              <button
                type="button"
                onClick={() => setShowPortfolioModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#F8FAFC] rounded-2xl p-3.5 border border-[#E6EBF3] space-y-1.5">
              <p className="text-[13.5px] font-bold text-[#111827]">
                2025 인천 스마트시티 서비스 UX 리디자인
              </p>
              <p className="text-[12px] text-[#64748B]">
                Figma 프로토타이핑 · 디자인 시스템 구축 · 공모전 우수상
              </p>
            </div>
            <div className="bg-[#F8FAFC] rounded-2xl p-3.5 border border-[#E6EBF3] space-y-1.5">
              <p className="text-[13.5px] font-bold text-[#111827]">
                캠퍼스 ESG 텀블러 리워드 앱 UI/UX
              </p>
              <p className="text-[12px] text-[#64748B]">
                모바일 UI 디자인 · 팀 프로젝트 완주 2회 · 피어 리뷰 4.9/5.0
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPortfolioModal(false)}
              className="w-full h-11 rounded-xl bg-[#1D63ED] text-white text-[14px] font-bold cursor-pointer"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
