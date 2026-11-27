import { useEffect } from 'react';
import { NEIS_GUIDE, SHEET_GUIDE, SHEET_URL } from '../data/schedules';
import { dLabel, diffDays } from '../lib/date';
import { STATUS_LABEL, dateText, roleNames, statusOf } from '../lib/schedule';
import type { Schedule } from '../types/schedule';

function Shell({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-ink/35 px-4 py-12" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-[640px] rounded-xl border border-line bg-white" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-[18px] font-bold">{title}</h2>
          <button onClick={onClose} className="h-8 rounded-md border border-line px-3 text-[13px] font-semibold text-sub hover:text-ink">
            닫기
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

interface DetailProps {
  title: string;
  items: Schedule[];
  today: string;
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  onCopy: (s: Schedule) => void;
  onClose: () => void;
}

export function DetailModal({ title, items, today, checked, onToggle, onCopy, onClose }: DetailProps) {
  return (
    <Shell title={title} onClose={onClose}>
      {!items.length && <p className="text-[14px] text-mute">이 날짜에는 해당 역할의 일정이 없습니다.</p>}
      <div className="flex flex-col gap-4">
        {items.map((s) => (
          <article key={s.id} className="rounded-lg border border-line p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[16.5px] font-bold">{s.title}</h3>
                <div className="num mt-0.5 text-[13px] text-sub">
                  {dateText(s)} · {dLabel(diffDays(s.start, today))} · {STATUS_LABEL[statusOf(s, today, !!checked[s.id])]}
                </div>
              </div>
              <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-[13px] text-sub">
                <input type="checkbox" checked={!!checked[s.id]} onChange={() => onToggle(s.id)} className="h-4 w-4 accent-navy" />
                확인
              </label>
            </div>
            <p className="mt-2 text-[14px] text-sub">{s.summary}</p>
            {s.details && (
              <ul className="mt-3 list-disc space-y-1 rounded-md bg-soft py-3 pl-8 pr-4 text-[14px] leading-relaxed">
                {s.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <span className="min-w-[200px] flex-1 text-[12.5px] text-sub">대상: {roleNames(s.roles)}</span>
              {s.kind !== 'school' && (
                <div className="flex shrink-0 gap-2 whitespace-nowrap">
                {(s.kind === 'check' || s.kind === 'fix') && (
                  <a href={SHEET_URL} target="_blank" rel="noopener noreferrer" className="flex h-8 items-center rounded-md bg-navy px-3 text-[13px] font-semibold text-white hover:bg-navy-dark">
                    점검 스프레드시트 열기 ↗
                  </a>
                )}
                <button onClick={() => onCopy(s)} className="h-8 rounded-md border border-line px-3 text-[13px] font-semibold text-sub hover:border-navy hover:text-navy">
                  안내 문구 복사
                </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}

export function GuideModal({ onClose }: { onClose: () => void }) {
  return (
    <Shell title="1차 점검 · 나이스 출력 방법" onClose={onClose}>
      <ol className="list-decimal space-y-1.5 pl-5 text-[14.5px] leading-relaxed">
        {NEIS_GUIDE.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <h3 className="mt-5 text-[14px] font-bold text-navy">출력 목록</h3>
      <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[14px]">
        {NEIS_GUIDE.outputs.map((o, i) => (
          <li key={o} className="flex items-baseline gap-2">
            <span className="num w-[52px] shrink-0 text-[12.5px] font-bold text-sub">출력{i + 1})</span>
            {o}
          </li>
        ))}
      </ul>
      <p className="mt-5 rounded-md border border-[#efd9b0] bg-warn-tint px-4 py-3 text-[13.5px] text-warn">{NEIS_GUIDE.note}</p>
    </Shell>
  );
}

export function SheetGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <Shell title="점검 스프레드시트 작성 방법" onClose={onClose}>
      <p className="rounded-md border border-[#f3d0cc] bg-due-tint px-4 py-3 text-[13.5px] font-medium leading-relaxed text-due">{SHEET_GUIDE.warning}</p>
      {SHEET_GUIDE.sections.map((sec) => (
        <section key={sec.title} className="mt-5">
          <h3 className="text-[14px] font-bold text-navy">{sec.title}</h3>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[14px] leading-relaxed">
            {sec.steps.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </section>
      ))}
      <p className="mt-5 rounded-md bg-soft px-4 py-3 text-[13.5px] text-sub">{SHEET_GUIDE.tip}</p>
      <a href={SHEET_URL} target="_blank" rel="noopener noreferrer" className="mt-5 flex h-10 items-center justify-center rounded-md bg-navy text-[14px] font-bold text-white hover:bg-navy-dark">
        점검 스프레드시트 열기 ↗
      </a>
    </Shell>
  );
}
