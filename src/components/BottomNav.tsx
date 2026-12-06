import { Home, MapPin, MessageSquare, Plus, User } from 'lucide-react';
import type { TabKey } from '../types';

interface BottomNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  unreadChatCount?: number;
}

export default function BottomNav({
  activeTab,
  onSelectTab,
  unreadChatCount = 0,
}: BottomNavProps) {
  return (
    <nav
      aria-label="하단 내비게이션"
      className="shrink-0 bg-white border-t border-[#E6EBF3] px-2 pt-1.5 pb-2.5 sm:pb-3 z-30"
    >
      <div className="grid grid-cols-5 items-end">
        {/* 1. 홈 */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer group"
        >
          <Home
            className={`w-[21px] h-[21px] transition-colors ${
              activeTab === 'home'
                ? 'text-[#1D63ED] fill-[#1D63ED]'
                : 'text-[#64748B] group-hover:text-[#111827]'
            }`}
            strokeWidth={activeTab === 'home' ? 2.2 : 1.9}
          />
          <span
            className={`text-[10.5px] whitespace-nowrap ${
              activeTab === 'home'
                ? 'font-bold text-[#1D63ED]'
                : 'font-medium text-[#64748B]'
            }`}
          >
            홈
          </span>
        </button>

        {/* 2. 모임존 */}
        <button
          type="button"
          onClick={() => onSelectTab('zones')}
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer group"
        >
          <MapPin
            className={`w-[21px] h-[21px] transition-colors ${
              activeTab === 'zones'
                ? 'text-[#1D63ED] fill-[#1D63ED]/20'
                : 'text-[#64748B] group-hover:text-[#111827]'
            }`}
            strokeWidth={activeTab === 'zones' ? 2.3 : 1.9}
          />
          <span
            className={`text-[10.5px] whitespace-nowrap ${
              activeTab === 'zones'
                ? 'font-bold text-[#1D63ED]'
                : 'font-medium text-[#64748B]'
            }`}
          >
            모임존
          </span>
        </button>

        {/* 3. 모집등록 (Center Prominent Action) */}
        <button
          type="button"
          onClick={() => onSelectTab('create')}
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer group"
        >
          <span
            className={`w-11 h-11 -mt-4 rounded-full flex items-center justify-center shadow-[0_6px_14px_rgba(29,99,237,0.35)] transition-transform active:scale-95 ${
              activeTab === 'create'
                ? 'bg-[#1552CD] ring-4 ring-[#DBEAFE]'
                : 'bg-[#1D63ED] group-hover:bg-[#1654D1]'
            }`}
          >
            <Plus className="w-6 h-6 text-white" strokeWidth={2.5} />
          </span>
          <span className="text-[10.5px] font-bold text-[#1D63ED] whitespace-nowrap">
            모집등록
          </span>
        </button>

        {/* 4. 채팅·공강 */}
        <button
          type="button"
          onClick={() => onSelectTab('chat')}
          className="relative flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer group"
        >
          <div className="relative">
            <MessageSquare
              className={`w-[21px] h-[21px] transition-colors ${
                activeTab === 'chat'
                  ? 'text-[#1D63ED] fill-[#1D63ED]'
                  : 'text-[#64748B] group-hover:text-[#111827]'
              }`}
              strokeWidth={activeTab === 'chat' ? 2.2 : 1.9}
            />
            {unreadChatCount > 0 && activeTab !== 'chat' && (
              <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[#F59E0B] ring-2 ring-white" />
            )}
          </div>
          <span
            className={`text-[10.5px] whitespace-nowrap ${
              activeTab === 'chat'
                ? 'font-bold text-[#1D63ED]'
                : 'font-medium text-[#64748B]'
            }`}
          >
            채팅·공강
          </span>
        </button>

        {/* 5. 프로필 */}
        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className="flex flex-col items-center justify-center gap-1 min-h-[44px] cursor-pointer group"
        >
          <User
            className={`w-[21px] h-[21px] transition-colors ${
              activeTab === 'profile'
                ? 'text-[#1D63ED] fill-[#1D63ED]/20'
                : 'text-[#64748B] group-hover:text-[#111827]'
            }`}
            strokeWidth={activeTab === 'profile' ? 2.3 : 1.9}
          />
          <span
            className={`text-[10.5px] whitespace-nowrap ${
              activeTab === 'profile'
                ? 'font-bold text-[#1D63ED]'
                : 'font-medium text-[#64748B]'
            }`}
          >
            프로필
          </span>
        </button>
      </div>
    </nav>
  );
}
