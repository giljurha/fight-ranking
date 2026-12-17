import { useMutation, useQuery } from '@tanstack/react-query'
import type { WeightClassCode } from '@/features/weight-class'
import { fightKeys, useInvalidateAll } from '@/shared/api/queryKeys'
import { createFighter, getFighter, getFighters, updateFighter } from './api'
import type { FighterInput } from './types'

export function useFighters(weightClass?: WeightClassCode, q?: string) {
  return useQuery({
    queryKey: fightKeys.fighterList(weightClass, q),
    queryFn: ({ signal }) => getFighters({ weightClass, q: q || undefined }, signal),
  })
}

export function useFighter(id: number) {
  return useQuery({
    queryKey: fightKeys.fighter(id),
    queryFn: ({ signal }) => getFighter(id, signal),
  })
}

export function useCreateFighter() {
  const invalidate = useInvalidateAll()
  return useMutation({ mutationFn: createFighter, onSuccess: invalidate })
}

export function useUpdateFighter(id: number) {
  const invalidate = useInvalidateAll()
  return useMutation({ mutationFn: (input: FighterInput) => updateFighter(id, input), onSuccess: invalidate })
}
