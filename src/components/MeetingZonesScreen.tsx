import { useMemo, useState } from 'react';
import { MapPin, Search, X } from 'lucide-react';
import { CAMPUS_ZONES } from '../data/mockData';

interface MeetingZonesScreenProps {
  selectedZoneId: string;
  onSelectZone: (zoneId: string, zoneTitle: string) => void;
}

type ZoneFilter = '전체' | '무료 · 0원' | '콘센트·와이파이' | '늦은 밤 가능';

const ZONE_FILTERS: ZoneFilter[] = [
  '전체',
  '무료 · 0원',
  '콘센트·와이파이',
  '늦은 밤 가능',
];

export default function MeetingZonesScreen({
  selectedZoneId,
  onSelectZone,
}: MeetingZonesScreenProps) {
  const [filter, setFilter] = useState<ZoneFilter>('전체');
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const filteredZones = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CAMPUS_ZONES.filter((zone) => {
      if (filter === '무료 · 0원' && !zone.isFree) return false;
      if (filter === '콘센트·와이파이' && !zone.hasPowerWifi) return false;
      if (filter === '늦은 밤 가능' && !zone.lateNightAvailable) return false;
      if (q) {
        const hay = `${zone.title} ${zone.shortName} ${zone.features.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filter, query]);

  return (
    <div className="flex-1 flex flex-col bg-[#F5F7FB] min-h-0">
      {/* Header */}
      <header className="bg-white px-4 pt-3.5 pb-3 border-b border-[#EEF2F7] shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-[20px] font-extrabold text-[#111827] tracking-tight">
              모임존
            </h1>
            <span className="inline-flex items-center gap-1 bg-[#EBF2FE] text-[#1D4ED8] text-[11px] font-bold px-2.5 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5 text-[#1D63ED]" />
              인하공전 캠퍼스
            </span>
          </div>

          <button
            type="button"
            aria-label="모임존 검색"
            onClick={() => setShowSearch((prev) => !prev)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#1E293B] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={2} />
          </button>
        </div>

        {showSearch && (
          <div className="mt-2.5 flex items-center gap-2 bg-[#F1F5F9] rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-[#64748B] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="스터디룸, 카페, 라운지 검색..."
              autoFocus
              className="flex-1 bg-transparent text-[13px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[#64748B] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3.5 pb-5 space-y-3.5">
        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {ZONE_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-3.5 py-2 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1D63ED] text-white shadow-xs'
                    : 'bg-white text-[#475569] border border-[#E6EBF3] hover:border-[#CBD5E1]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Live Campus Zone Status Card */}
        <section className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[15px] font-extrabold text-[#111827]">
              실시간 캠퍼스 존 현황
            </h2>
            <span className="text-[12px] font-bold text-[#1D63ED] tabular-nums">
              오늘 팀 모임 11건
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {CAMPUS_ZONES.map((zone) => {
              const selected = selectedZoneId === zone.id;
              const dotClass =
                zone.statusColor === 'amber'
                  ? 'bg-[#F59E0B]'
                  : zone.statusColor === 'green'
                  ? 'bg-[#10B981]'
                  : 'bg-[#1D63ED]';

              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onSelectZone(zone.id, zone.title)}
                  className={`rounded-xl p-3 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-2 border-[#1D63ED] bg-[#F5F8FF]'
                      : 'border border-[#E6EBF3] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <span className="text-[12.5px] font-extrabold text-[#111827] truncate">
                      {zone.shortName}
                    </span>
                    <span className={`w-2 h-2 rounded-full shrink-0 ${dotClass}`} />
                  </div>
                  <p className="text-[11px] font-medium text-[#475569] truncate">
                    {zone.statusText}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Zone Detail Cards */}
        <div className="space-y-3.5">
          {filteredZones.map((zone) => {
            const isSelected = selectedZoneId === zone.id;
            const badgeStyle =
              zone.badgeVariant === 'amber'
                ? 'bg-[#F5A623] text-[#111827]'
                : zone.badgeVariant === 'blue'
                ? 'bg-[#EBF2FE] text-[#1D4ED8]'
                : 'bg-[#DCFCE7] text-[#166534]';

            return (
              <article
                key={zone.id}
                className="bg-white rounded-[20px] border border-[#E6EBF3] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${badgeStyle}`}
                  >
                    {zone.badgeText}
                  </span>
                  <span
                    className={`text-[13px] font-extrabold tabular-nums ${
                      zone.isFree ? 'text-[#1D63ED]' : 'text-[#111827]'
                    }`}
                  >
                    {zone.costText}
                  </span>
                </div>

                <h3 className="text-[16px] font-extrabold text-[#111827] mb-1">
                  {zone.title}
                </h3>
                <p className="text-[12.5px] text-[#64748B] mb-3">{zone.walkTimeAndActivity}</p>

                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {zone.features.map((feat) => (
                    <span
                      key={feat}
                      className="bg-[#F1F5F9] text-[#1E293B] text-[11.5px] font-bold px-2.5 py-1 rounded-full"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                  <span className="text-[12px] text-[#64748B]">{zone.actionNote}</span>
                  <button
                    type="button"
                    onClick={() => onSelectZone(zone.id, zone.title)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-[#0F766E] text-white'
                        : 'bg-[#1D63ED] hover:bg-[#1654D1] text-white'
                    }`}
                  >
                    {isSelected ? '선택됨' : '이 구역 선택'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
