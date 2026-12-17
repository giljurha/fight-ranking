import { useQuery } from '@tanstack/react-query'
import type { WeightClassCode } from '@/features/weight-class'
import { fightKeys } from '@/shared/api/queryKeys'
import { getRanking } from './api'

export function useRanking(weightClass: WeightClassCode) {
  return useQuery({
    queryKey: fightKeys.ranking(weightClass),
    queryFn: ({ signal }) => getRanking(weightClass, signal),
  })
}
