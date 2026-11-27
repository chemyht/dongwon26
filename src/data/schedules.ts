/**
 * 2026 동원중학교 학교생활기록부 점검 일정 데이터
 * ─────────────────────────────────────────────
 * 교무부에서 날짜·내용을 고칠 때는 이 파일만 수정하면 됩니다.
 *  - 날짜는 'YYYY-MM-DD' 형식으로 씁니다.
 *  - roles에는 아래 ROLES의 id를 넣습니다. 여러 개를 넣을 수 있습니다.
 *  - kind: check(점검 기간) / deadline(마감) / fix(수정) / meeting(연수·회의) / school(학사일정)
 */
import type { Role, RoleId, Schedule } from '../types/schedule';

export const SCHOOL = '동원중학교';
export const APP_TITLE = '2026 학교생활기록부 점검 일정';
export const PLACE = '제1교무실';

export const ROLES: Role[] = [
  { id: 'homeroom', name: '담임교사', call: '담임' },
  { id: 'subject', name: '교과교사', call: '교과' },
  { id: 'club', name: '동아리 담임', call: '동아리 담임' },
  { id: 'freesem', name: '자유학기 담당(1학년)', call: '자유학기 담당' },
  { id: 'admin', name: '업무 담당(교무)', call: '업무 담당' },
];

/** 모든 교사 (2·3·4차 항목 담당, 수정일 등) */
const TEACHERS: RoleId[] = ['homeroom', 'subject', 'club', 'freesem'];

/** 달력에 표시할 공휴일 */
export const HOLIDAYS: Record<string, string> = {
  '2026-12-25': '성탄절',
  '2027-01-01': '신정',
};

const FIX_DETAILS = [
  '점검 스프레드시트를 참고하여 오류 내용 수정 후 {담당교사/담임교사 수정 후 서명}에 이름 입력',
  '{수정할 내용}은 수정 후에도 지우지 않기 (점검 결과 기록으로 결재)',
  '13시까지 마쳐야 점검하지 않은 선생님께 개별 연락을 드릴 수 있습니다',
  '주소를 잘못 찾은 내용이 있으면 해당 선생님 시트로 옮겨 주세요',
];

export const SCHEDULES: Schedule[] = [
  {
    id: 'training',
    start: '2026-12-09',
    time: '15:30',
    title: '학생부 점검 일정·기재요령 안내 연수',
    summary: '교직원 회의 · 점검 일정과 중요 기재요령 재안내',
    roles: [...TEACHERS, 'admin'],
    kind: 'meeting',
  },
  {
    id: 'exam',
    start: '2026-12-14',
    end: '2026-12-16',
    title: '2학년 기말고사',
    summary: '학사일정',
    roles: [],
    kind: 'school',
  },
  {
    id: 'check1',
    start: '2026-12-07',
    end: '2026-12-11',
    title: '1차 점검 (입력 마무리·출력)',
    summary: '나이스 자료반영 → 검증 → 출력1~10 / 교과는 과세특 출력',
    details: [
      '[담임] [학생부]-[학교생활기록부]-[자료반영] → 학생 모두 선택 후 ‘전체 반영’',
      '[담임] [학생부]-[학교생활기록부]-[자료검증] → 전체 선택 후 ‘검증’ (오류가 하나도 없어야 함)',
      '[담임] 출력1~10 출력 (상단 ‘1차 점검 방법’ 참고)',
      '[교과] 과목별 세부능력 및 특기사항 출력 (1·2학기 모두, 자유학기 포함)',
    ],
    roles: ['homeroom', 'subject'],
    kind: 'check',
    label: '1차 점검',
  },
  {
    id: 'input-done',
    start: '2026-12-11',
    title: '모든 내용 입력 완료',
    summary: '점검 시트 기본자료 입력 완료 (자유학기 과세특 1기, 행특 포함)',
    roles: ['homeroom', 'subject'],
    kind: 'deadline',
    label: '입력 마감',
  },
  {
    id: 'club-done',
    start: '2026-12-11',
    title: '동아리 특기사항 작성 완료',
    summary: '작성은 동아리 담임, 출력은 담임교사가 1차 점검 때 함께',
    details: [
      '동아리 특기사항은 동아리 담임 선생님이 작성합니다.',
      '담임교사가 1차 점검 출력9) 창의적체험활동(항목별)로 출력·확인합니다.',
    ],
    roles: ['club'],
    kind: 'deadline',
    label: '동아리 마감',
  },
  {
    id: 'free1-done',
    start: '2026-12-11',
    title: '자유학기 1기 과세특 입력 완료',
    summary: '1학년 자유학기 1기 세부능력 및 특기사항',
    roles: ['freesem'],
    kind: 'deadline',
    label: '자유학기 1기',
  },
  {
    id: 'submit1',
    start: '2026-12-17',
    time: '16:00',
    title: '1차 점검 출력물 제출',
    summary: `${PLACE} · 양면 출력`,
    details: [
      '담임교사: 1차 점검표 작성 후 출력물 제출 (양면 출력)',
      '교과교사: 과세특(자유학기 포함) 출력물 제출 (양면 출력)',
      `제출 장소: ${PLACE}`,
    ],
    roles: ['homeroom', 'subject', 'admin'],
    kind: 'deadline',
    label: '1차 마감',
  },
  {
    id: 'free2-done',
    start: '2026-12-21',
    title: '자유학기 2기 입력 완료',
    summary: '주제선택, 진로탐색',
    roles: ['freesem'],
    kind: 'deadline',
    label: '자유학기 2기',
  },
  {
    id: 'check2',
    start: '2026-12-18',
    end: '2026-12-22',
    title: '2차 점검 (항목 담당)',
    summary: '빨간 펜으로 밑줄 → 점검 스프레드시트에 작성',
    details: [
      `${PLACE}에서 2차 점검표와 담당 항목별 출력물 수령`,
      '학교생활기록부 항목별 출력물 점검 및 오류 확인',
      '확인된 오류에 빨간색 펜으로 밑줄',
      '해당 내용을 생기부 점검 스프레드시트에 직접 작성 후 {점검자 기록 후 서명}에 이름 입력',
    ],
    roles: TEACHERS,
    kind: 'check',
    label: '2차 점검',
  },
  {
    id: 'check2-end',
    start: '2026-12-22',
    time: '16:00',
    title: '2차 점검 마감',
    summary: '3차 항목 담당 교사에게 출력물·점검표 전달',
    roles: TEACHERS,
    kind: 'deadline',
    label: '2차 마감',
  },
  {
    id: 'fix1',
    start: '2026-12-23',
    time: '13:00',
    title: '오류 수정 · 확인란 체크',
    summary: '점검 스프레드시트 참고하여 수정',
    details: FIX_DETAILS,
    roles: TEACHERS,
    kind: 'fix',
    label: '수정',
  },
  {
    id: 'check3',
    start: '2026-12-28',
    end: '2026-12-30',
    title: '3차 점검 (항목 담당)',
    summary: '파란 펜으로 밑줄 → 점검 스프레드시트에 작성',
    details: [
      '학교생활기록부 항목별 출력물 점검 및 오류 확인',
      '추가 오류에 파란색 펜으로 밑줄',
      '해당 내용을 생기부 점검 스프레드시트에 직접 작성 후 {점검자 기록 후 서명}에 이름 입력',
    ],
    roles: TEACHERS,
    kind: 'check',
    label: '3차 점검',
  },
  {
    id: 'check3-end',
    start: '2026-12-30',
    time: '16:00',
    title: '3차 점검 마감',
    summary: '4차 항목 담당 교사에게 출력물·점검표 전달',
    roles: TEACHERS,
    kind: 'deadline',
    label: '3차 마감',
  },
  {
    id: 'remind',
    start: '2026-12-30',
    time: '15:30',
    title: '교직원 회의 · 남은 일정 안내',
    summary: '다음 날 13:00 수정 마감 리마인드',
    roles: [...TEACHERS, 'admin'],
    kind: 'meeting',
  },
  {
    id: 'fix2',
    start: '2026-12-31',
    time: '13:00',
    title: '오류 수정 · 확인란 체크',
    summary: '점검 스프레드시트 참고하여 수정',
    details: FIX_DETAILS,
    roles: TEACHERS,
    kind: 'fix',
    label: '수정',
  },
  {
    id: 'check4',
    start: '2027-01-04',
    end: '2027-01-05',
    title: '4차 점검 (항목 담당)',
    summary: '초록 펜으로 밑줄 → 점검 스프레드시트에 작성, 점검표 작성',
    details: [
      '학교생활기록부 항목별 출력물 점검 및 오류 확인, 점검표 작성',
      '추가 오류에 초록색 펜으로 밑줄',
      '해당 내용을 생기부 점검 스프레드시트에 직접 작성 후 {점검자 기록 후 서명}에 이름 입력',
    ],
    roles: TEACHERS,
    kind: 'check',
    label: '4차 점검',
  },
  {
    id: 'fix3',
    start: '2027-01-06',
    time: '13:00',
    title: '오류 수정 · 확인란 체크',
    summary: '점검 스프레드시트 참고하여 수정',
    details: FIX_DETAILS,
    roles: TEACHERS,
    kind: 'fix',
    label: '수정',
  },
  {
    id: 'final',
    start: '2027-01-07',
    title: '출결 마감 · 재출력 제출 (종업식)',
    summary: `이전 출력물, 점검표와 함께 ${PLACE}로 제출`,
    details: [
      '출결 마감 완료',
      '모든 항목 검증 완료 후 항목별 재출력',
      `이전 출력물과 함께 ${PLACE}로 제출, 점검표 제출`,
    ],
    roles: ['homeroom', 'admin'],
    kind: 'deadline',
    label: '최종 마감',
  },
  {
    id: 'check5',
    start: '2027-01-08',
    end: '2027-01-29',
    title: '5차 최종 점검 (교무)',
    summary: '교무부장·교감·업무 담당 · 수정 요청을 받으면 evpn으로 수정',
    details: [
      '2026학년도 학교생활기록부 최종 점검 (담당 교사, 교무부장, 교감)',
      '수정이 필요한 선생님께 오류 내용 수정 요청 → 수정 완료 (evpn 신청)',
      '2026학년도 하반기 학교생활기록부 교육청 점검 (1월 말 예정)',
    ],
    roles: [...TEACHERS, 'admin'],
    kind: 'check',
    label: '5차 점검',
  },
];

/** 1차 점검 방법 (나이스) */
export const NEIS_GUIDE = {
  steps: [
    "[학생부]-[학교생활기록부]-[자료반영] → 학생 모두 선택 후 '전체 반영'",
    "[학생부]-[학교생활기록부]-[자료검증] → 전체 선택 후 '검증' (오류가 하나도 없어야 합니다)",
  ],
  outputs: [
    '학력이력',
    '인적사항(학생)',
    '학적사항',
    '출결사항(현재학년)',
    '수상경력',
    '봉사활동상황(현재학년)',
    '행동특성및종합의견(현재학년)',
    '독서활동상황',
    '창의적체험활동(항목별)',
    '(1학년)자유학기활동',
  ],
  note: "창체 시수가 0인데 특기사항이 있어 오류가 나면 '교육과정에 편제되지 않음'이라고 입력해 주세요.",
};

/** 생기부 점검 스프레드시트 (구글 시트) */
export const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1QmFKs5T6FjKgVF3Y_D3qyuSJKjZBE8jpvz8LCVx7Poc/edit?usp=sharing';

/** 점검 스프레드시트 작성 방법 */
export const SHEET_GUIDE = {
  warning:
    '{수정할 내용}에 입력된 내용은 학교생활기록부를 수정한 뒤에도 절대 삭제하면 안 됩니다. 수정 여부를 확인하고, 점검 결과 기록으로 남겨 결재를 받아야 합니다.',
  sections: [
    {
      title: '점검 후 수정할 내용 작성 (항목 담당 교사)',
      steps: [
        '점검한 학년·반 탭 선택',
        '{점검 항목}은 필터 박스에서 선택하여 자동 입력, 나머지는 관련 내용 직접 입력',
        '내용 작성 후 {점검자 기록 후 서명}에 성명 입력',
      ],
    },
    {
      title: '점검 결과 확인',
      steps: [
        '담임교사: 자신이 담임인 반 탭 선택 후, 점검 항목 중 담임교사 입력 항목 확인',
        '담당교사: 자신이 학생부를 기록한 반 탭 선택 후, 점검 항목과 과목(또는 반) 확인',
      ],
    },
    {
      title: '오류 수정 후 작성',
      steps: [
        '오류 수정 후 {수정할 내용}은 지우지 않고 {담당교사 수정 후 서명} 또는 {담임교사 수정 후 서명}에 성명 입력',
        '오류가 아니라고 생각할 때: {수정 불필요 사유 기록}에 내용 입력 후 수정 후 서명란에 성명 입력',
      ],
    },
  ],
  tip: '세특은 과목 앞에 (1학기), (2학기)를 붙여 주세요. 예) (1학기) 국어',
};
