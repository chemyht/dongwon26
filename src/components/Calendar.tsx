import { useEffect, useRef, useState } from 'react';
import { addDays, holidayName, parse, ymd } from '../lib/date';
import { onDate } from '../lib/schedule';
import type { Schedule } from '../types/schedule';

interface Props {
  year: number;
  month: number; // 0~11
  list: Schedule[];
  today: string;
  checked: Record<string, boolean>;
  onMove: (delta: number) => void;
  onToday: () => void;
  onDay: (ds: string) => void;
}

const HEAD = ['일', '월', '화', '수', '목', '금', '토'];

const CHIP: Record<Schedule['kind'], string> = {
  check: 'bg-navy-tint text-navy-dark',
  deadline: 'bg-due-tint text-due',
  fix: 'bg-warn-tint text-warn',
  meeting: 'bg-white text-ink border border-line',
  school: 'bg-soft text-sub',
};

export default function Calendar({ year, month, list, today, checked, onMove, onToday, onDay }: Props) {
  const first = new Date(year, month, 1, 12);
  const off = first.getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const weeks = Math.ceil((off + days) / 7);
  const cells = Array.from({ length: weeks * 7 }, (_, i) => addDays(first, i - off));
  // 칸 높이에 맞춰 보여 줄 일정 수 계산
  const body = useRef<HTMLDivElement>(null);
  const [maxChips, setMaxChips] = useState(3);
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const rowH = (el.clientHeight - 30) / weeks;
      setMaxChips(Math.max(1, Math.floor((rowH - 30) / 21)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [weeks]);
  const navBtn = 'h-8 w-8 rounded-md border border-line text-sub hover:border-navy hover:text-navy';

  return (
    <section className="flex min-h-0 flex-col rounded-lg border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
        <div className="flex items-center gap-2">
          <button className={navBtn} onClick={() => onMove(-1)} aria-label="이전 달">
            ‹
          </button>
          <h2 className="num w-[110px] text-center text-[17px] font-bold">
            {year}년 {month + 1}월
          </h2>
          <button className={navBtn} onClick={() => onMove(1)} aria-label="다음 달">
            ›
          </button>
          <button className="ml-1 h-8 rounded-md border border-line px-3 text-[13px] font-semibold text-sub hover:border-navy hover:text-navy" onClick={onToday}>
            오늘
          </button>
        </div>
        <div className="flex items-center gap-3 text-[12px] text-sub">
          <Legend cls={CHIP.check} name="점검 기간" />
          <Legend cls={CHIP.deadline} name="마감" />
          <Legend cls={CHIP.fix} name="수정" />
          <Legend cls={CHIP.meeting} name="연수·회의" />
        </div>
      </div>
      <div
        ref={body}
        className="grid min-h-0 flex-1 gap-px bg-line"
        style={{ gridTemplateColumns: '0.45fr repeat(5, minmax(0,1fr)) 0.45fr', gridTemplateRows: `auto repeat(${weeks}, minmax(0,1fr))` }}
      >
        {HEAD.map((h, i) => (
          <div key={h} className={`bg-soft py-1.5 text-center text-[12px] font-bold ${i === 0 ? 'text-due' : i === 6 ? 'text-navy' : 'text-sub'}`}>
            {h}
          </div>
        ))}
        {cells.map((d) => {
          const ds = ymd(d);
          const out = d.getMonth() !== month;
          const w = d.getDay();
          const hol = holidayName(ds);
          const evs = out ? [] : list.filter((s) => onDate(s, ds));
          const hasDue = evs.some((s) => (s.kind === 'deadline' || s.kind === 'fix') && s.start === ds);
          const isToday = ds === today;
          return (
            <button
              key={ds}
              onClick={() => !out && onDay(ds)}
              disabled={out}
              className={`flex min-h-0 flex-col overflow-hidden p-1.5 text-left ${out ? 'bg-soft' : 'bg-white hover:bg-[#fbfcfe]'} ${
                isToday ? 'outline-2 -outline-offset-2 outline-navy' : ''
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={`num text-[13px] font-bold ${out ? 'text-mute/60' : w === 0 || hol ? 'text-due' : w === 6 ? 'text-navy' : 'text-ink'} ${
                    hasDue ? 'rounded-full border border-due px-1.5 leading-5' : ''
                  }`}
                >
                  {d.getDate()}
                </span>
                {hol && !out && <span className="text-[11px] font-medium text-due">{hol}</span>}
                {isToday && <span className="rounded bg-navy px-1 text-[10.5px] font-bold text-white">오늘</span>}
              </div>
              <div className="mt-1 flex min-h-0 flex-col gap-0.5">
                {evs.slice(0, evs.length > maxChips ? maxChips - 1 : maxChips).map((s) => (
                  <span
                    key={s.id}
                    title={s.title}
                    className={`shrink-0 truncate rounded px-1.5 py-[2px] text-[12px] font-semibold leading-tight ${CHIP[s.kind]} ${
                      checked[s.id] ? 'line-through opacity-50' : ''
                    }`}
                  >
                    {s.start === ds && s.time ? <span className="num mr-1 font-bold">{s.time}</span> : null}
                    {s.label && s.start === ds ? s.label : s.title}
                  </span>
                ))}
                {evs.length > maxChips && <span className="shrink-0 px-1 text-[11.5px] font-semibold text-sub">+{evs.length - maxChips + 1}건 더보기</span>}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Legend({ cls, name }: { cls: string; name: string }) {
  return (
    <span className="flex items-center gap-1">
      <i className={`inline-block h-2.5 w-2.5 rounded-sm ${cls}`} />
      {name}
    </span>
  );
}

export function initialMonth(list: Schedule[], today: string): { y: number; m: number } {
  const starts = list.map((s) => s.start).sort();
  const first = starts[0];
  const last = starts[starts.length - 1];
  const pick = first && today < first ? first : last && today > last ? last : today;
  const d = parse(pick);
  return { y: d.getFullYear(), m: d.getMonth() };
}
