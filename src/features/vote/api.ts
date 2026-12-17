import { client, request } from '@/shared/api/client'
import type { VoteDirection, VoteTally } from './types'

/** 팬 투표 (누구나, 로그인 없음) */
export function voteFighter(fighterId: number, direction: VoteDirection) {
  return request(() => client.post<void>(`/fighters/${fighterId}/votes`, { direction }))
}

/** 선수별 팬 투표 수 (관리자만) */
export function getVoteTallies(signal?: AbortSignal) {
  return request(() => client.get<VoteTally[]>('/admin/votes', { signal }))
}
