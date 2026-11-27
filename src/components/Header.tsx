import { APP_TITLE, SCHOOL } from '../data/schedules';
import { addDays, dLabel, diffDays, fmtDot, parse, ymd } from '../lib/date';
import { endOf, isDeadline } from '../lib/schedule';
import type { Schedule } from '../types/schedule';

interface Props {
  today: string;
  list: Schedule[];
  checked: Record<string, boolean>;
  onOpen: (s: Schedule) => void;
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 border-l border-line px-5 first:border-l-0 first:pl-0">
      <div className="text-[12.5px] font-medium text-sub">{label}</div>
      <div className="mt-1 truncate text-[15px] font-bold">{children}</div>
    </div>
  );
}

export default function Header({ today, list, checked, onOpen }: Props) {
  const work = list.filter((s) => s.kind !== 'school');
  const todayItems = work.filter((s) => s.start <= today && today <= endOf(s));
  const ongoing = work.filter((s) => s.kind === 'check' && s.start <= today && today <= endOf(s))[0];
  const nextCheck = work.filter((s) => s.kind === 'check' && s.start > today)[0];
  const deadlines = work.filter((s) => isDeadline(s) && s.start >= today && !checked[s.id]);
  const next = deadlines[0];
  const weekEnd = ymd(addDays(parse(today), 6 - parse(today).getDay()));
  const thisWeek = deadlines.filter((s) => s.start <= weekEnd);

  const link = (s: Schedule, text: React.ReactNode) => (
    <button className="max-w-full truncate text-left hover:text-navy hover:underline" onClick={() => onOpen(s)}>
      {text}
    </button>
  );

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-6 px-8 pb-3 pt-5">
        <div>
          <div className="text-[13px] font-bold text-navy">{SCHOOL} · 교무기획부</div>
          <h1 className="mt-0.5 text-[24px] font-extrabold leading-tight tracking-[-0.6px]">{APP_TITLE}</h1>
        </div>
        <div className="text-right text-[13px] text-sub">
          기준일 <b className="num ml-1 text-[15px] text-ink">{fmtDot(today)}</b>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1600px] grid-cols-4 px-8 pb-4">
        <Stat label="오늘 일정">
          {todayItems.length ? (
            link(todayItems[0], `${todayItems[0].title}${todayItems.length > 1 ? ` 외 ${todayItems.length - 1}건` : ''}`)
          ) : (
            <span className="font-medium text-mute">없음</span>
          )}
        </Stat>
        <Stat label={ongoing ? '진행 중인 점검' : '다음 점검'}>
          {ongoing ? (
            link(ongoing, `${ongoing.title} · ~${fmtDot(endOf(ongoing))}`)
          ) : nextCheck ? (
            link(nextCheck, <span className="num">{`${nextCheck.title} · ${fmtDot(nextCheck.start)} 시작`}</span>)
          ) : (
            <span className="font-medium text-mute">없음</span>
          )}
        </Stat>
        <Stat label="다음 마감">
          {next ? (
            link(
              next,
              <>
                <span className="num mr-2 rounded bg-due-tint px-1.5 py-0.5 text-[13px] text-due">{dLabel(diffDays(next.start, today))}</span>
                {next.title}
              </>,
            )
          ) : (
            <span className="font-medium text-mute">없음</span>
          )}
        </Stat>
        <Stat label="남은 마감">
          <span className="num">{deadlines.length}건</span>
          <span className="ml-2 text-[13px] font-medium text-sub">이번 주 {thisWeek.length}건</span>
        </Stat>
      </div>
    </header>
  );
}
