# project_fight_ranking

격투 자체 랭킹 프론트 (Next.js 16 + React Query). 백엔드는 `C:\letsgo\backend\fight_ranking` (`:fight`, 포트 8086).

```bash
npm install
cp .env.example .env.local   # 백엔드 주소가 다르면 수정
npm run dev                  # http://localhost:3000
```

| 경로 | 화면 |
| --- | --- |
| `/?weight=LIGHT` | 체급별 랭킹 |
| `/fighters` | 선수 검색 |
| `/fighters/{id}` | 프로필·최근 5경기·전적·예정 경기 |
| `/schedule` | 다가오는 경기 / 최근 결과 |
| `/admin` | 선수 등록, 경기 잡기, 결과 입력 (관리자 토큰, 로컬 기본값 `local-admin-token`) |
