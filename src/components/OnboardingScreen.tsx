import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Camera,
  CheckCircle2,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import {
  isSupabaseConfigured,
  normalizeInhaEmail,
  requestStudentEmailOtp,
  verifyStudentEmailOtp,
} from '../lib/supabase';

interface OnboardingScreenProps {
  onAuthenticated: (email: string, methodLabel: string) => void;
}

export default function OnboardingScreen({ onAuthenticated }: OnboardingScreenProps) {
  const [authTab, setAuthTab] = useState<'webmail' | 'studentCard'>('webmail');
  const [studentInput, setStudentInput] = useState('202445012');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(168); // 02:48
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'info' | 'success' | 'error';
    text: string;
  } | null>(null);

  // Mobile Student ID Tab states
  const [cardDept, setCardDept] = useState('컴퓨터시스템과');
  const [cardStudentNo, setCardStudentNo] = useState('202445012');
  const [cardFileName, setCardFileName] = useState<string | null>(null);

  // Countdown timer when OTP is sent
  useEffect(() => {
    if (!otpSent || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpSent, secondsLeft]);

  const formattedTimer = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(
    secondsLeft % 60
  ).padStart(2, '0')}`;

  const handleSkip = () => {
    onAuthenticated('202612045@itc.ac.kr', '테스트 재학생 계정');
  };

  const handleSendOtp = async () => {
    if (isSending) return;
    setIsSending(true);
    setFeedback(null);

    const res = await requestStudentEmailOtp(studentInput);
    setIsSending(false);

    if (res.ok) {
      setOtpSent(true);
      setSecondsLeft(168);
      setFeedback({ type: 'info', text: res.message });
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  };

  const runVerifyOtp = async (codeValue: string) => {
    if (isVerifying) return;
    setIsVerifying(true);
    setFeedback(null);

    const res = await verifyStudentEmailOtp(studentInput, codeValue);
    setIsVerifying(false);

    if (res.ok) {
      setFeedback({ type: 'success', text: res.message });
      window.setTimeout(() => {
        onAuthenticated(res.email, '웹메일 인증');
      }, 280);
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  };

  const handleOtpInputChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '').slice(0, 6);
    setOtpCode(digitsOnly);
    if (digitsOnly.length === 6) {
      void runVerifyOtp(digitsOnly);
    }
  };

  const handleBottomSubmit = () => {
    if (authTab === 'webmail') {
      if (otpCode.length === 6) {
        void runVerifyOtp(otpCode);
      } else {
        void handleSendOtp();
      }
      return;
    }

    const email = normalizeInhaEmail(cardStudentNo || '202445012');
    onAuthenticated(email, `모바일 학생증 (${cardDept})`);
  };

  const hasDomainAlready = studentInput.trim().toLowerCase().includes('@itc.ac.kr');

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7FB] overflow-y-auto no-scrollbar">
      <div className="px-5 pt-4 pb-6 flex-1 flex flex-col">
        {/* Top Brand Row + Skip Button */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1D63ED] flex items-center justify-center shadow-[0_4px_12px_rgba(29,99,237,0.28)]">
              <GraduationCap className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[18px] font-extrabold text-[#111827] tracking-tight">
                인하크루
              </span>
              <span className="text-[13px] font-bold text-[#1D63ED]">InhaCrew</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="px-2.5 py-1.5 rounded-lg text-[12.5px] font-semibold text-[#64748B] hover:text-[#1D63ED] hover:bg-[#E8F0FE] transition-colors cursor-pointer"
          >
            건너뛰기(Skip)
          </button>
        </div>

        {/* Location Badge */}
        <div className="mb-3">
          <span className="inline-flex items-center gap-1.5 bg-[#E6EEFE] text-[#1D4ED8] text-[11.5px] font-semibold px-3 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            인천 미추홀구 · 인하공업전문대학 전용
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-[23px] leading-[1.35] font-extrabold text-[#111827] tracking-tight mb-4">
          취업 포트폴리오를 완성한 인
          <br />
          하공전 선배·동기의 <span className="text-[#1D63ED] tabular-nums">87%</span>
          <br />
          가 첫 팀 매칭으로 시작했어요
        </h1>

        {/* Live Student Activity Social Proof Card */}
        <div className="bg-white rounded-2xl border border-[#E6EBF3] px-4 py-3 mb-5 flex items-center justify-between shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
          <div className="flex items-center gap-2.5 text-[13px] text-[#334155]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] shrink-0" aria-hidden="true" />
            <span>
              현재 <strong className="font-bold text-[#111827] tabular-nums">42개 학과 1,240명</strong>{' '}
              인증 활동 중
            </span>
          </div>
          <BadgeCheck className="w-5 h-5 text-[#1D63ED] shrink-0" />
        </div>

        {/* Auth Method Segmented Tabs */}
        <div className="bg-white rounded-2xl border border-[#E6EBF3] p-1 grid grid-cols-2 gap-1 mb-4 shadow-[0_1px_4px_rgba(15,23,42,0.02)]">
          <button
            type="button"
            onClick={() => {
              setAuthTab('webmail');
              setFeedback(null);
            }}
            className={`py-2.5 px-2 rounded-xl text-[12.5px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
              authTab === 'webmail'
                ? 'bg-[#1D63ED] text-white shadow-sm'
                : 'text-[#64748B] hover:text-[#111827]'
            }`}
          >
            웹메일 인증 (@itc.ac.kr)
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthTab('studentCard');
              setFeedback(null);
            }}
            className={`py-2.5 px-2 rounded-xl text-[12.5px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
              authTab === 'studentCard'
                ? 'bg-[#1D63ED] text-white shadow-sm'
                : 'text-[#64748B] hover:text-[#111827]'
            }`}
          >
            모바일 학생증 10초 인증
          </button>
        </div>

        {/* Main Authentication Card */}
        {authTab === 'webmail' ? (
          <div className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 mb-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <label
              htmlFor="inha-student-id"
              className="block text-[12.5px] font-bold text-[#1E293B] mb-2"
            >
              인하공전 웹메일 아이디
            </label>

            <div className="flex items-center rounded-xl border border-[#D8E0EC] bg-white overflow-hidden focus-within:border-[#1D63ED] focus-within:ring-2 focus-within:ring-[#1D63ED]/15 mb-3">
              <input
                id="inha-student-id"
                type="text"
                value={studentInput}
                onChange={(e) => setStudentInput(e.target.value)}
                placeholder="학번 또는 웹메일 입력 (예: 202445012)"
                className="flex-1 min-w-0 px-3.5 py-3 text-[14.5px] font-medium text-[#111827] placeholder:text-[#94A3B8] focus:outline-none"
              />
              {!hasDomainAlready && (
                <span className="px-3.5 py-3 bg-[#F8FAFC] border-l border-[#E6EBF3] text-[13px] font-medium text-[#64748B] shrink-0">
                  @itc.ac.kr
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => void handleSendOtp()}
              disabled={isSending}
              className="w-full py-3 rounded-xl bg-[#E6F0FE] hover:bg-[#D9E8FE] active:scale-[0.99] text-[#1E40AF] text-[13.5px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 mb-4"
            >
              <Mail className="w-4 h-4" />
              <span>{isSending ? '인증번호 발송 중...' : '인증번호 받기'}</span>
            </button>

            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="inha-otp-code"
                className="text-[12.5px] font-bold text-[#1E293B]"
              >
                6자리 인증번호 입력
              </label>
              <span className="bg-[#FBF0CE] text-[#784600] text-[11.5px] font-extrabold px-2 py-0.5 rounded-md tabular-nums">
                {formattedTimer}
              </span>
            </div>

            <input
              id="inha-otp-code"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otpCode}
              onChange={(e) => handleOtpInputChange(e.target.value)}
              placeholder="482910"
              className="w-full px-3.5 py-3 rounded-xl border border-[#D8E0EC] bg-white text-[17px] font-mono font-bold tracking-[0.28em] text-[#111827] placeholder:text-[#CBD5E1] focus:outline-none focus:border-[#1D63ED] focus:ring-2 focus:ring-[#1D63ED]/15 mb-3"
            />

            {feedback && (
              <div
                role="status"
                className={`mb-3 rounded-xl px-3 py-2.5 text-[12px] leading-relaxed flex items-start gap-2 ${
                  feedback.type === 'error'
                    ? 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]'
                    : feedback.type === 'success'
                    ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
                    : 'bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE]'
                }`}
              >
                {feedback.type === 'error' ? (
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setAuthTab('studentCard')}
              className="text-left text-[12px] font-semibold text-[#1D63ED] hover:underline leading-snug cursor-pointer"
            >
              웹메일 비밀번호를 모르시나요? 모바일 학생증 캡처로 바로 인증 →
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 mb-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3">
            <div>
              <label className="block text-[12.5px] font-bold text-[#1E293B] mb-1.5">
                소속 학과 및 학번
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={cardDept}
                  onChange={(e) => setCardDept(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-[#D8E0EC] text-[13px] font-medium text-[#111827] focus:outline-none focus:border-[#1D63ED]"
                  placeholder="예: 컴퓨터시스템과"
                />
                <input
                  type="text"
                  value={cardStudentNo}
                  onChange={(e) => setCardStudentNo(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-[#D8E0EC] text-[13px] font-medium text-[#111827] tabular-nums focus:outline-none focus:border-[#1D63ED]"
                  placeholder="예: 202445012"
                />
              </div>
            </div>

            <label className="block border-2 border-dashed border-[#CBD5E1] hover:border-[#1D63ED] rounded-xl p-4 text-center bg-[#F8FAFC] cursor-pointer transition-colors">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setCardFileName(file.name);
                }}
              />
              <Camera className="w-6 h-6 text-[#1D63ED] mx-auto mb-1.5" />
              <p className="text-[13px] font-bold text-[#1E293B]">
                {cardFileName ? `첨부됨: ${cardFileName}` : '인하공전 모바일 학생증 캡처 업로드'}
              </p>
              <p className="text-[11.5px] text-[#64748B] mt-0.5">
                헤이영 캠퍼스 · 모바일 학생증 화면 지원 (10초 내 자동 확인)
              </p>
            </label>
          </div>
        )}

        {/* Privacy Notice Card */}
        <div className="bg-[#F8FAFC] rounded-2xl border border-[#E6EBF3] px-3.5 py-3 flex items-start gap-2.5 mb-5">
          <Lock className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
          <p className="text-[12px] leading-[1.45] text-[#475569]">
            학과·학번만 암호화 검증하며 성적·개인 연락처는 수집하지 않아요.
            {!isSupabaseConfigured && (
              <span className="block text-[11px] text-[#64748B] mt-0.5">
                현재 Supabase 미연결 미리보기 모드로 동작 중입니다.
              </span>
            )}
          </p>
        </div>

        {/* Primary CTA */}
        <div className="mt-auto">
          <button
            type="button"
            onClick={handleBottomSubmit}
            disabled={isVerifying}
            className="w-full h-[52px] rounded-2xl bg-[#1D63ED] hover:bg-[#1654D1] active:scale-[0.99] text-white text-[15px] font-bold shadow-[0_6px_16px_rgba(29,99,237,0.28)] transition-all cursor-pointer disabled:opacity-60"
          >
            {isVerifying ? '인증 확인 중...' : '재학생 인증하고 팀원 만나기'}
          </button>
        </div>
      </div>
    </div>
  );
}
