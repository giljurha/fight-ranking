import { useMutation, useQuery } from '@tanstack/react-query'
import { fightKeys } from '@/shared/api/queryKeys'
import { getVoteTallies, voteFighter } from './api'
import type { VoteDirection } from './types'

/** 투표는 레이팅·랭킹에 영향이 없으므로 다른 목록은 새로 고치지 않음 */
export function useVoteFighter(id: number) {
  return useMutation({ mutationFn: (direction: VoteDirection) => voteFighter(id, direction) })
}

export function useVoteTallies() {
  return useQuery({ queryKey: fightKeys.voteTallies(), queryFn: ({ signal }) => getVoteTallies(signal) })
}
