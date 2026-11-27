# 2026 동원중학교 학교생활기록부 점검 일정

교직원이 역할별로 생기부 점검 일정과 마감을 확인하는 웹 앱입니다. (React + TypeScript + Vite + Tailwind CSS)

## 일정 고치기 (교무부)
- `src/data/schedules.ts` 파일만 고치면 됩니다. 날짜, 시간, 제목, 설명, 대상 역할(roles)이 모두 여기에 있습니다.
- 역할 id: `homeroom`(담임교사) · `subject`(교과교사) · `club`(동아리 담임) · `freesem`(자유학기 담당) · `admin`(업무 담당)
- 공휴일은 같은 파일의 `HOLIDAYS`에 있습니다.

## 실행·빌드
```bash
npm install      # 처음 한 번
npm run dev      # 미리보기 (http://localhost:5173)
npm run build    # docs/index.html 생성
```
`docs/index.html`은 CSS·JS가 모두 들어간 파일 하나라서, 그대로 메신저로 보내도 열립니다.

## GitHub Pages 배포
1. 저장소 Settings → Pages → Source: **Deploy from a branch**, Branch: **main**, 폴더: **/docs**
2. 일정을 고칠 때마다: `schedules.ts` 수정 → `npm run build` → 커밋·푸시

## 기능
- 역할 탭 6개(전체·담임·교과·동아리 담임·자유학기·업무 담당), 선택한 역할은 다음에 열어도 유지
- 요약: 오늘 일정, 진행 중인 점검, 다음 마감(D-day), 남은 마감
- 주요 일정 목록(내부 스크롤): 날짜·기간, 일정명, 대상 역할, 점검 사항, 상태(예정/진행중/마감임박/오늘 마감/완료)
- 월간 달력, 날짜·일정을 누르면 세부 점검 사항
- 일정별·역할별 메신저 안내 문구 복사, 1차 점검(나이스 출력) 방법
- 확인 체크는 각 선생님 브라우저에만 저장
