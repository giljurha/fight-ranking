import { useMutation, useQuery } from '@tanstack/react-query'
import { fightKeys, useInvalidateAll } from '@/shared/api/queryKeys'
import { cancelBout, createBout, getBouts, getFighterBouts, recordBoutResult } from './api'
import type { BoutResultInput, BoutStatus } from './types'

export function useBouts(status: BoutStatus) {
  return useQuery({
    queryKey: fightKeys.boutList(status),
    queryFn: ({ signal }) => getBouts(status, 50, signal),
  })
}

export function useFighterBouts(id: number) {
  return useQuery({
    queryKey: fightKeys.fighterBouts(id),
    queryFn: ({ signal }) => getFighterBouts(id, signal),
  })
}

export function useCreateBout() {
  const invalidate = useInvalidateAll()
  return useMutation({ mutationFn: createBout, onSuccess: invalidate })
}

export function useRecordBoutResult() {
  const invalidate = useInvalidateAll()
  return useMutation({
    mutationFn: ({ boutId, input }: { boutId: number; input: BoutResultInput }) => recordBoutResult(boutId, input),
    onSuccess: invalidate,
  })
}

export function useCancelBout() {
  const invalidate = useInvalidateAll()
  return useMutation({ mutationFn: cancelBout, onSuccess: invalidate })
}
