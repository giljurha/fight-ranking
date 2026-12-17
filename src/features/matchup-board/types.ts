/** 대진 한쪽 선수 */
export interface PairFighter {
  id: number
  name: string
  nickname: string | null
  imageUrl: string | null
  gym: string | null
  /** 체급 내 순위 */
  rank: number
  rating: number
  recordWins: number
  recordLosses: number
  recordDraws: number
}

/** 대진 하나. a 가 순위가 높은 쪽. 표는 A→B, B→A 를 합친 수 */
export interface MatchupPair {
  a: PairFighter
  b: PairFighter
  votes: number
}

/** 표가 많은 순 */
export interface MatchupBoard {
  pairs: MatchupPair[]
  totalVotes: number
}
