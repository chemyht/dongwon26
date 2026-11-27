import { useCallback, useEffect, useMemo, useState } from 'react';
import Calendar, { initialMonth } from './components/Calendar';
import Header from './components/Header';
import { DetailModal, GuideModal, SheetGuideModal } from './components/Modals';
import RoleFilter from './components/RoleFilter';
import ScheduleList from './components/ScheduleList';
import { ROLES, SCHEDULES } from './data/schedules';
import { fmtDot, todayStr } from './lib/date';
import { eventMessage, matchesFilter, onDate, roleMessage } from './lib/schedule';
import type { FilterId, Schedule } from './types/schedule';

const K_ROLE = 'dongwon2026.role';
const K_DONE = 'dongwon2026.done';

function load<T>(k: string, d: T): T {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : d;
  } catch {
    return d;
  }
}
function save(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* 저장 불가 환경 */
  }
}

const SORTED = [...SCHEDULES].sort((a, b) => a.start.localeCompare(b.start) || (a.time ?? '99').localeCompare(b.time ?? '99'));

type Modal = { kind: 'detail'; title: string; items: Schedule[] } | { kind: 'guide' } | { kind: 'sheet' } | null;

export default function App() {
  const [today, setToday] = useState(todayStr());
  const [filter, setFilter] = useState<FilterId>(() => {
    const f = load<FilterId>(K_ROLE, 'all');
    return f === 'all' || ROLES.some((r) => r.id === f) ? f : 'all';
  });
  const [checked, setChecked] = useState<Record<string, boolean>>(() => load(K_DONE, {}));
  const [cal, setCal] = useState(() => initialMonth(SORTED, todayStr()));
  const [modal, setModal] = useState<Modal>(null);
  const [toast, setToast] = useState('');

  // 자정이 지나면 기준일 갱신
  useEffect(() => {
    const t = setInterval(() => setToday(todayStr()), 60000);
    return () => clearInterval(t);
  }, []);

  const list = useMemo(() => SORTED.filter((s) => matchesFilter(s, filter)), [filter]);
  const counts = useMemo(() => {
    const c = { all: SORTED.length } as Record<FilterId, number>;
    ROLES.forEach((r) => (c[r.id] = SORTED.filter((s) => matchesFilter(s, r.id)).length));
    return c;
  }, []);

  const changeFilter = (f: FilterId) => {
    setFilter(f);
    save(K_ROLE, f);
  };
  const toggle = useCallback((id: string) => {
    setChecked((c) => {
      const n = { ...c };
      if (n[id]) delete n[id];
      else n[id] = true;
      save(K_DONE, n);
      return n;
    });
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2600);
  };
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify('안내 문구를 복사했습니다. 메신저에 붙여 넣으세요.');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      notify(ok ? '안내 문구를 복사했습니다. 메신저에 붙여 넣으세요.' : '복사하지 못했습니다.');
    }
  };

  const moveMonth = (delta: number) =>
    setCal(({ y, m }) => {
      const d = new Date(y, m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const openOne = useCallback((s: Schedule) => setModal({ kind: 'detail', title: s.title, items: [s] }), []);
  const openDay = (ds: string) => setModal({ kind: 'detail', title: fmtDot(ds), items: list.filter((s) => onDate(s, ds)) });

  return (
    <div className="flex h-full min-h-[680px] flex-col">
      <Header today={today} list={list} checked={checked} onOpen={openOne} onSheetGuide={() => setModal({ kind: 'sheet' })} />
      <RoleFilter
        value={filter}
        counts={counts}
        onChange={changeFilter}
        onCopyAll={() => copy(roleMessage(list, filter, today))}
        onGuide={() => setModal({ kind: 'guide' })}
      />
      <main className="mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 grid-cols-[minmax(380px,460px)_minmax(0,1fr)] gap-4 px-8 pb-6">
        <ScheduleList list={list} today={today} checked={checked} filterKey={filter} onToggle={toggle} onOpen={openOne} />
        <Calendar
          year={cal.y}
          month={cal.m}
          list={list}
          today={today}
          checked={checked}
          onMove={moveMonth}
          onToday={() => setCal(initialMonth(SORTED, today))}
          onDay={openDay}
        />
      </main>

      {modal?.kind === 'detail' && (
        <DetailModal
          title={modal.title}
          items={modal.items}
          today={today}
          checked={checked}
          onToggle={toggle}
          onCopy={(s) => copy(eventMessage(s, filter, today))}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.kind === 'guide' && <GuideModal onClose={() => setModal(null)} />}
      {modal?.kind === 'sheet' && <SheetGuideModal onClose={() => setModal(null)} />}
      <div
        role="status"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-lg bg-ink px-5 py-3 text-[14px] font-semibold text-white transition-opacity ${
          toast ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
