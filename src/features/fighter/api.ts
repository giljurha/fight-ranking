import type { WeightClassCode } from '@/features/weight-class'
import { client, request } from '@/shared/api/client'
import type { Fighter, FighterInput } from './types'

// ---------- 조회 (누구나) ----------

export function getFighters(params: { weightClass?: WeightClassCode; q?: string }, signal?: AbortSignal) {
  return request(() => client.get<Fighter[]>('/fighters', { params, signal }))
}

export function getFighter(fighterId: number, signal?: AbortSignal) {
  return request(() => client.get<Fighter>(`/fighters/${fighterId}`, { signal }))
}

/** 상세 페이지 조회수 +1 (누구나). 새 조회수를 돌려줌 */
export function recordFighterView(fighterId: number) {
  return request(() => client.post<{ viewCount: number }>(`/fighters/${fighterId}/views`))
}

// ---------- 관리 (X-Admin-Token 필요) ----------

export function createFighter(input: FighterInput) {
  return request(() => client.post<Fighter>('/fighters', input))
}

export function updateFighter(fighterId: number, input: FighterInput) {
  return request(() => client.put<Fighter>(`/fighters/${fighterId}`, input))
}
