/** 붙여봐: 선수 둘을 골라 보고 싶은 대진에 투표하고, 체급 전체 대진 순위를 봄. 다른 기능은 이 파일을 통해서만 가져다 씀 */

export type { MatchupBoard, MatchupPair, PairFighter } from './types'
export { useMatchupBoard, useVotePair } from './queries'
export { default as MatchupBoardView } from './components/MatchupBoardView'
