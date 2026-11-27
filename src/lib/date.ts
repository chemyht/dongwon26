import { HOLIDAYS } from '../data/schedules';

export const DOW = ['일', '월', '화', '수', '목', '금', '토'];

const pad = (n: number) => String(n).padStart(2, '0');

export function ymd(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parse(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

/** a - b (일) */
export function diffDays(a: string, b: string): number {
  return Math.round((parse(a).getTime() - parse(b).getTime()) / 86400000);
}

export function todayStr(): string {
  return ymd(new Date());
}

/** 12.17.(목) */
export function fmtDot(s: string): string {
  const d = parse(s);
  return `${d.getMonth() + 1}.${d.getDate()}.(${DOW[d.getDay()]})`;
}

/** 12/17 */
export function fmtMD(s: string): string {
  const d = parse(s);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function dow(s: string): string {
  return DOW[parse(s).getDay()];
}

export function holidayName(s: string): string {
  return HOLIDAYS[s] ?? '';
}

export function isOffDay(s: string): boolean {
  const w = parse(s).getDay();
  return w === 0 || w === 6 || !!HOLIDAYS[s];
}

export function dLabel(n: number): string {
  return n === 0 ? 'D-day' : n > 0 ? `D-${n}` : `D+${-n}`;
}
