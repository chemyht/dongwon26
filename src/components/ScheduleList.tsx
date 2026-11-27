import { useEffect, useRef, useState } from 'react';
import { statusOf } from '../lib/schedule';
import type { Schedule } from '../types/schedule';
import ScheduleItem from './ScheduleItem';

interface Props {
  list: Schedule[];
  today: string;
  checked: Record<string, boolean>;
  filterKey: string;
  onToggle: (id: string) => void;
  onOpen: (s: Schedule) => void;
}

export default function ScheduleList({ list, today, checked, filterKey, onToggle, onOpen }: Props) {
  const [hideDone, setHideDone] = useState(false);
  const box = useRef<HTMLUListElement>(null);
  const rows = list.map((s) => ({ s, st: statusOf(s, today, !!checked[s.id]) }));
  const shown = hideDone ? rows.filter((r) => r.st !== 'done') : rows;
  const left = rows.filter((r) => r.st !== 'done').length;

  // 역할을 바꾸면 아직 끝나지 않은 첫 일정이 보이도록
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>('li[data-status]:not([data-status="done"])');
    el.scrollTop = first ? Math.max(0, first.offsetTop - 34) : 0;
  }, [filterKey]);

  let lastMonth = '';
  return (
    <section className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h2 className="text-[16px] font-bold">
          주요 일정 <span className="num ml-1 text-[13px] font-medium text-sub">남은 일정 {left}건 / 전체 {rows.length}건</span>
        </h2>
        <label className="flex cursor-pointer items-center gap-1.5 text-[13px] text-sub">
          <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} className="accent-navy" />
          완료 숨기기
        </label>
      </div>
      <ul ref={box} className="scroll-thin relative min-h-0 flex-1 overflow-y-auto">
        {shown.map(({ s, st }) => {
          const m = s.start.slice(0, 7);
          const head =
            m !== lastMonth ? (
              <li key={`m-${m}`} className="num sticky top-0 z-10 border-b border-line bg-soft px-5 py-1.5 text-[12.5px] font-bold text-navy">
                {Number(m.slice(0, 4))}년 {Number(m.slice(5))}월
              </li>
            ) : null;
          lastMonth = m;
          return [
            head,
            <ScheduleItem key={s.id} item={s} status={st} checked={!!checked[s.id]} onToggle={() => onToggle(s.id)} onOpen={() => onOpen(s)} />,
          ];
        })}
        {!shown.length && <li className="px-5 py-10 text-center text-[14px] text-mute">표시할 일정이 없습니다.</li>}
      </ul>
    </section>
  );
}
