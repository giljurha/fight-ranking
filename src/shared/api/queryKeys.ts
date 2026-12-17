/**
 * React Query 키를 한곳에 모아 둠.
 * 기능끼리 서로의 캐시를 무효화해야 하므로(경기 결과 → 랭킹·선수) 각 기능 폴더가 아니라 shared에 둠
 */

import { useQueryClient } from '@tanstack/react-query'

export const fightKeys = {
  weightClasses: () => ['weightClasses'] as const,
  rankings: () => ['rankings'] as const,
  ranking: (wc: string) => ['rankings', wc] as const,
  fighters: () => ['fighters'] as const,
  fighterList: (wc?: string, q?: string) => ['fighters', 'list', wc ?? null, q ?? ''] as const,
  fighter: (id: number) => ['fighters', 'detail', id] as const,
  fighterBouts: (id: number) => ['fighters', 'bouts', id] as const,
  // 'fighters' 아래에 두어 경기·선수가 바뀌면(useInvalidateAll) 후보도 다시 계산되게 함
  matchups: (id: number) => ['fighters', 'matchups', id] as const,
  // 붙여봐 화면 대진 순위. 'fighters' 아래라 선수·경기가 바뀌면 같이 새로 고침
  matchupBoard: (wc: string) => ['fighters', 'matchupBoard', wc] as const,
  opponentSearch: (wc: string, q: string) => ['fighters', 'opponentSearch', wc, q] as const,
  bouts: () => ['bouts'] as const,
  boutList: (status: string) => ['bouts', status] as const,
  voteTallies: () => ['votes', 'tallies'] as const,
}

/** 선수·경기가 바뀌면 랭킹·전적·일정이 모두 영향을 받으므로 통째로 새로 고침 */
export function useInvalidateAll() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: fightKeys.rankings() }),
      queryClient.invalidateQueries({ queryKey: fightKeys.fighters() }),
      queryClient.invalidateQueries({ queryKey: fightKeys.bouts() }),
    ])
}
