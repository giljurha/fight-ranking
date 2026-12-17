import type { WeightClassCode } from '@/features/weight-class'
import { client, request } from '@/shared/api/client'
import type { MatchupBoard } from './types'

/** 체급 전체 대진 순위 (선수 상세 페이지에서 받은 표도 합쳐서 셈) */
export function getMatchupBoard(weightClass: WeightClassCode, signal?: AbortSignal) {
  return request(() => client.get<MatchupBoard>('/matchups', { params: { weightClass }, signal }))
}

/** 붙여봐: 두 선수 대진에 한 표 (누구나, 로그인 없음) */
export function votePair(fighterAId: number, fighterBId: number) {
  return request(() => client.post<void>('/matchups', { fighterAId, fighterBId }))
}
