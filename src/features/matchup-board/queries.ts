import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { WeightClassCode } from '@/features/weight-class'
import { fightKeys } from '@/shared/api/queryKeys'
import { getMatchupBoard, votePair } from './api'

export function useMatchupBoard(weightClass: WeightClassCode) {
  return useQuery({
    queryKey: fightKeys.matchupBoard(weightClass),
    queryFn: ({ signal }) => getMatchupBoard(weightClass, signal),
  })
}

/** 투표 후 대진 순위와 두 선수의 상세 페이지 후보 집계를 새로 고침 */
export function useVotePair(weightClass: WeightClassCode) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ a, b }: { a: number; b: number }) => votePair(a, b),
    onSuccess: (_, { a, b }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: fightKeys.matchupBoard(weightClass) }),
        queryClient.invalidateQueries({ queryKey: fightKeys.matchups(a) }),
        queryClient.invalidateQueries({ queryKey: fightKeys.matchups(b) }),
      ]),
  })
}
