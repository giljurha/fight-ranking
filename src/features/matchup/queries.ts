import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fightKeys } from '@/shared/api/queryKeys'
import { getMatchups, searchOpponents, voteMatchup } from './api'

/** 상대 검색. 검색어가 없으면 요청하지 않음 */
export function useOpponentSearch(weightClass: string, q: string) {
  return useQuery({
    queryKey: fightKeys.opponentSearch(weightClass, q),
    queryFn: ({ signal }) => searchOpponents(weightClass, q, signal),
    enabled: q.length > 0,
  })
}

export function useMatchups(fighterId: number) {
  return useQuery({
    queryKey: fightKeys.matchups(fighterId),
    queryFn: ({ signal }) => getMatchups(fighterId, signal),
  })
}

/** 투표 후 이 선수의 후보 집계만 새로 고침 (레이팅·랭킹에는 영향 없음) */
export function useVoteMatchup(fighterId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (opponentId: number) => voteMatchup(fighterId, opponentId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: fightKeys.matchups(fighterId) }),
  })
}
