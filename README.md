# project_fight_ranking — 한국 격투 기록

한국에서 열린 격투 대회(ROAD FC · 블랙컴뱃 · ZFN)와 경기 결과를 연도별 타임라인으로 보여 주는 프론트 (Next.js 16 + React Query).
백엔드는 `C:\letsgo\backend\fight_ranking` (포트 8086, 조회 전용).

```bash
npm install
cp .env.example .env.local   # 백엔드 주소가 다르면 수정
npm run dev                  # http://localhost:3000
```

| 경로 | 화면 |
| --- | --- |
| `/` | 가장 최근 연도의 대회 타임라인 (월 → 대회 → 경기) |
| `/?year=2025&promotion=ROAD_FC` | 연도·단체 지정 (주소로 공유 가능) |
| `/events/{id}` | 대회 하나, 모든 경기 펼침 |

코드: `src/features/archive` (API·쿼리·화면), `src/app` (라우트), `src/shared` (API 클라이언트·공용 UI).
