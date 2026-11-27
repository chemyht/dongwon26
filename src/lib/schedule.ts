import { ROLES, SCHOOL } from '../data/schedules';
import type { FilterId, RoleId, Schedule, Status } from '../types/schedule';
import { dLabel, diffDays, fmtDot, isOffDay } from './date';

export const endOf = (s: Schedule) => (s.end && s.end > s.start ? s.end : s.start);

export const isDeadline = (s: Schedule) => s.kind === 'deadline' || s.kind === 'fix';

export function matchesFilter(s: Schedule, f: FilterId): boolean {
  if (f === 'all' || s.roles.length === 0) return true;
  return s.roles.includes(f);
}

/** 그 날짜 칸에 보일 일정 (여러 날 일정은 주말·공휴일에는 숨김) */
export function onDate(s: Schedule, ds: string): boolean {
  if (ds < s.start || ds > endOf(s)) return false;
  return ds === s.start || !isOffDay(ds);
}

/** 마감임박: 마감·수정 일정이 3일 이내 */
const SOON_DAYS = 3;

export function statusOf(s: Schedule, today: string, checked: boolean): Status {
  if (checked || endOf(s) < today) return 'done';
  if (s.start <= today && today <= endOf(s)) return isDeadline(s) ? 'today' : 'ongoing';
  if (isDeadline(s) && diffDays(s.start, today) <= SOON_DAYS) return 'soon';
  return 'upcoming';
}

export const STATUS_LABEL: Record<Status, string> = {
  done: '완료',
  ongoing: '진행중',
  today: '오늘 마감',
  soon: '마감임박',
  upcoming: '예정',
};

export function dateText(s: Schedule): string {
  const t = s.end && s.end > s.start ? `${fmtDot(s.start)} ~ ${fmtDot(s.end)}` : fmtDot(s.start);
  return s.time ? `${t} ${s.time}` : t;
}

export function roleNames(ids: RoleId[]): string {
  if (!ids.length) return '전체';
  return ROLES.filter((r) => ids.includes(r.id)).map((r) => r.name).join(', ');
}

/** 한 일정 안내 문구 (메신저용, 이모지 없이) */
export function eventMessage(s: Schedule, f: FilterId, today: string): string {
  const who = f === 'all' ? roleNames(s.roles.filter((r) => r !== 'admin')) : ROLES.find((r) => r.id === f)!.name;
  const lines = [
    `${who} 선생님께 안내드립니다.`,
    `▶ ${s.title} (${dateText(s)}, ${dLabel(diffDays(s.start, today))})`,
    `※ ${s.summary}`,
    ...(s.details ?? []).map((d) => `  - ${d}`),
    '확인 부탁드립니다.',
  ];
  return lines.join('\n');
}

/** 선택한 역할의 남은 일정 전체 안내 문구 */
export function roleMessage(list: Schedule[], f: FilterId, today: string): string {
  const who = f === 'all' ? '전체' : ROLES.find((r) => r.id === f)!.name;
  const rest = list.filter((s) => s.kind !== 'school' && endOf(s) >= today);
  const head = `[${SCHOOL}] 2026 학교생활기록부 점검 일정 안내 (${who})`;
  if (!rest.length) return `${head}\n남은 일정이 없습니다.`;
  return [
    head,
    ...rest.map((s) => `▶ ${dateText(s)} ${s.title}\n   ${s.summary}`),
    '일정에 맞춰 진행 부탁드립니다.',
  ].join('\n');
}
