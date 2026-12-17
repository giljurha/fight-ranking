/** 이 선수와 붙으면 좋을 상대 후보 한 명 */
export interface MatchupCandidate {
  fighterId: number
  name: string
  nickname: string | null
  imageUrl: string | null
  rating: number
  /** 상대 레이팅 - 이 선수 레이팅 */
  ratingDiff: number
  /** 체급 내 순위. 활동하지 않으면 null */
  rank: number | null
  recordWins: number
  recordLosses: number
  recordDraws: number
  /** 이 대진을 보고 싶다는 팬 투표 수 */
  votes: number
}

/** 상대 검색 결과 (GET /fighters 응답 중 여기서 쓰는 값만) */
export interface OpponentSearchResult {
  id: number
  name: string
  nickname: string | null
  imageUrl: string | null
  active: boolean
  rating: number
  rank: number | null
  recordWins: number
  recordLosses: number
  recordDraws: number
}

/** 표가 많은 순, 같으면 레이팅이 가까운 순 */
export interface Matchups {
  candidates: MatchupCandidate[]
  totalVotes: number
}
