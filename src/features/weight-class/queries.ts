import { useQuery } from '@tanstack/react-query'
import { fightKeys } from '@/shared/api/queryKeys'
import { getWeightClasses } from './api'

/** 체급 목록은 서버 코드에 고정돼 있으므로 한 번만 받음 */
export function useWeightClasses() {
  return useQuery({
    queryKey: fightKeys.weightClasses(),
    queryFn: ({ signal }) => getWeightClasses(signal),
    staleTime: Infinity,
  })
}
