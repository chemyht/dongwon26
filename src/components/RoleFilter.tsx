import { ROLES } from '../data/schedules';
import type { FilterId } from '../types/schedule';

interface Props {
  value: FilterId;
  counts: Record<FilterId, number>;
  onChange: (f: FilterId) => void;
  onCopyAll: () => void;
  onGuide: () => void;
}

const TABS: { id: FilterId; name: string }[] = [{ id: 'all', name: '전체' }, ...ROLES.map((r) => ({ id: r.id, name: r.name }))];

const btn = 'h-9 rounded-md border border-line bg-white px-3 text-[13.5px] font-semibold text-sub hover:border-navy hover:text-navy';

export default function RoleFilter({ value, counts, onChange, onCopyAll, onGuide }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-3 px-8 py-3">
      <div role="tablist" aria-label="역할 선택" className="inline-flex rounded-lg border border-line bg-white p-1">
        {TABS.map((t) => {
          const on = t.id === value;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => onChange(t.id)}
              className={`flex h-9 items-center gap-1.5 rounded-md px-4 text-[14px] font-semibold transition-colors ${
                on ? 'bg-navy text-white' : 'text-sub hover:bg-soft hover:text-ink'
              }`}
            >
              {t.name}
              <span className={`num text-[12px] font-medium ${on ? 'text-white/75' : 'text-mute'}`}>{counts[t.id]}</span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2">
        <button className={btn} onClick={onCopyAll} title="선택한 역할의 남은 일정을 메신저 안내 문구로 복사합니다">
          이 역할 일정 안내 문구 복사
        </button>
        <button className={btn} onClick={onGuide}>
          1차 점검 방법
        </button>
      </div>
    </div>
  );
}
