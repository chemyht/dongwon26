/** 역할 (전체는 필터 전용이라 여기 없음) */
export type RoleId = 'homeroom' | 'subject' | 'club' | 'freesem' | 'admin';

/** 역할 필터 탭 */
export type FilterId = 'all' | RoleId;

/**
 * 일정 종류
 * - check: 여러 날 진행하는 점검 기간
 * - deadline: 마감(입력 완료·제출·전달)
 * - fix: 오류 수정 마감(13:00)
 * - meeting: 연수·회의
 * - school: 학사일정(참고용)
 */
export type ScheduleKind = 'check' | 'deadline' | 'fix' | 'meeting' | 'school';

export interface Role {
  id: RoleId;
  name: string;
  /** 안내 문구 첫 줄에 들어갈 호칭 */
  call: string;
}

export interface Schedule {
  id: string;
  /** 시작일 YYYY-MM-DD */
  start: string;
  /** 종료일 YYYY-MM-DD (하루짜리면 생략) */
  end?: string;
  /** 시각 (예: '16:00') */
  time?: string;
  title: string;
  /** 목록에 보이는 한 줄 설명 */
  summary: string;
  /** 눌렀을 때 보이는 세부 점검 사항 */
  details?: string[];
  /** 대상 역할 (빈 배열이면 모든 역할에 표시) */
  roles: RoleId[];
  kind: ScheduleKind;
  /** 달력 날짜 옆 짧은 표시 (예: '1차 마감') */
  label?: string;
}

export type Status = 'done' | 'ongoing' | 'soon' | 'today' | 'upcoming';
