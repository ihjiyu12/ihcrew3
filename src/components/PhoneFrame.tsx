import type { ReactNode } from 'react';

interface PhoneFrameProps {
  children: ReactNode;
  toastMessage?: string | null;
}

export default function PhoneFrame({ children, toastMessage }: PhoneFrameProps) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#EAF0FA] via-[#F2F5FB] to-[#E2EAF7] flex items-center justify-center sm:py-6 sm:px-4">
      <div className="relative w-full max-w-[390px] min-h-screen sm:min-h-0 sm:h-[844px] bg-[#F5F7FB] sm:rounded-[44px] sm:border-[8px] sm:border-[#1E293B] sm:shadow-[0_28px_72px_rgba(15,23,42,0.18)] flex flex-col overflow-hidden">
        {/* Subtle top phone speaker / dynamic island bar on desktop preview */}
        <div className="hidden sm:flex items-center justify-between px-7 pt-2.5 pb-1 bg-white/90 backdrop-blur-sm shrink-0 select-none">
          <span className="text-[12px] font-bold tracking-tight text-[#111827] tabular-nums">9:41</span>
          <div className="w-[84px] h-[22px] rounded-full bg-[#111827]" aria-hidden="true" />
          <div className="flex items-center gap-1.5 text-[#111827]" aria-hidden="true">
            <div className="flex items-end gap-[1.5px] h-2.5">
              <span className="w-[2.5px] h-1 bg-[#111827] rounded-xs" />
              <span className="w-[2.5px] h-1.5 bg-[#111827] rounded-xs" />
              <span className="w-[2.5px] h-2 bg-[#111827] rounded-xs" />
              <span className="w-[2.5px] h-2.5 bg-[#111827] rounded-xs" />
            </div>
            <div className="w-5 h-2.5 rounded-[3px] border border-[#111827] p-[1.5px] flex items-center">
              <div className="w-full h-full bg-[#111827] rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Main Screen Content */}
        <div className="relative flex-1 flex flex-col min-h-0 overflow-hidden">
          {children}

          {/* Floating Toast Feedback inside Phone Frame */}
          {toastMessage && (
            <div className="pointer-events-none absolute bottom-20 left-4 right-4 z-50 flex justify-center">
              <div className="bg-[#111827]/95 text-white text-[12.5px] font-medium px-4 py-2.5 rounded-xl shadow-lg text-center max-w-full">
                {toastMessage}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
