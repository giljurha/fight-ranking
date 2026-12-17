import { client, request } from '@/shared/api/client'
import type { Matchups, OpponentSearchResult } from './types'

/** 같은 체급에서 이름으로 상대 찾기 (선수 목록 API를 그대로 씀) */
export function searchOpponents(weightClass: string, q: string, signal?: AbortSignal) {
  return request(() => client.get<OpponentSearchResult[]>('/fighters', { params: { weightClass, q }, signal }))
}

/** 붙으면 좋을 상대 후보와 팬 투표 수 */
export function getMatchups(fighterId: number, signal?: AbortSignal) {
  return request(() => client.get<Matchups>(`/fighters/${fighterId}/matchups`, { signal }))
}

/** 대진 희망 투표 (누구나, 로그인 없음) */
export function voteMatchup(fighterId: number, opponentId: number) {
  return request(() => client.post<void>(`/fighters/${fighterId}/matchups`, { opponentId }))
}
