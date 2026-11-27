import { ROLES } from '../data/schedules';
import { dow, fmtMD } from '../lib/date';
import { STATUS_LABEL, isDeadline } from '../lib/schedule';
import type { Schedule, Status } from '../types/schedule';

interface Props {
  item: Schedule;
  status: Status;
  checked: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

const BADGE: Record<Status, string> = {
  done: 'bg-soft text-mute border-line',
  ongoing: 'bg-navy-tint text-navy border-[#d5deec]',
  today: 'bg-due-tint text-due border-[#f3d0cc]',
  soon: 'bg-warn-tint text-warn border-[#efd9b0]',
  upcoming: 'bg-white text-sub border-line',
};

export default function ScheduleItem({ item, status, checked, onToggle, onOpen }: Props) {
  const done = status === 'done';
  const multi = item.end && item.end > item.start;
  const dl = isDeadline(item);
  const roles = item.roles.length ? ROLES.filter((r) => item.roles.includes(r.id)) : [];

  return (
    <li
      data-status={status}
      className={`grid grid-cols-[22px_58px_minmax(0,1fr)] gap-x-3 border-b border-line px-5 py-3.5 ${
        status === 'today' || status === 'soon' ? 'bg-[#fffdf8]' : 'bg-white'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        aria-label={`${item.title} 확인 표시`}
        className="mt-1 h-[18px] w-[18px] cursor-pointer accent-navy"
      />
      <div className={`num leading-tight ${done ? 'opacity-45' : ''}`}>
        <div className={`text-[19px] font-extrabold tracking-[-0.5px] ${dl ? 'text-due' : 'text-ink'}`}>{fmtMD(item.start)}</div>
        <div className="mt-0.5 text-[12px] font-medium text-sub">
          {dow(item.start)}요일{multi ? ` ~${fmtMD(item.end!)}` : ''}
        </div>
        {item.time && <div className="mt-0.5 text-[12px] font-bold text-navy">{item.time}</div>}
      </div>
      <button onClick={onOpen} className="min-w-0 text-left">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`text-[15.5px] font-bold leading-snug ${done ? 'text-mute line-through decoration-1' : 'text-ink'} ${
              item.kind === 'school' ? 'font-medium text-sub' : ''
            }`}
          >
            {item.title}
          </span>
          <span className={`num shrink-0 rounded border px-2 py-0.5 text-[11.5px] font-bold ${BADGE[status]}`}>{STATUS_LABEL[status]}</span>
        </div>
        <p className={`mt-1 text-[13px] leading-snug ${done ? 'text-mute' : 'text-sub'}`}>{item.summary}</p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {roles.length === 0 ? (
            <span className="rounded border border-line bg-soft px-1.5 text-[11.5px] font-medium text-sub">학사일정</span>
          ) : roles.length >= 4 && item.roles.includes('club') && item.roles.includes('freesem') ? (
            <span className="rounded border border-line bg-soft px-1.5 text-[11.5px] font-medium text-sub">
              모든 교사{item.roles.includes('admin') ? ' · 업무 담당' : ''}
            </span>
          ) : (
            roles.map((r) => (
              <span key={r.id} className="rounded border border-line bg-soft px-1.5 text-[11.5px] font-medium text-sub">
                {r.name}
              </span>
            ))
          )}
        </div>
      </button>
    </li>
  );
}
