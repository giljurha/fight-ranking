import { client, request } from '@/shared/api/client'
import type { Bout, BoutResultInput, BoutStatus, CreateBoutInput } from './types'

// ---------- 조회 (누구나) ----------

export function getBouts(status: BoutStatus, size = 50, signal?: AbortSignal) {
  return request(() => client.get<Bout[]>('/bouts', { params: { status, size }, signal }))
}

export function getFighterBouts(fighterId: number, signal?: AbortSignal) {
  return request(() => client.get<Bout[]>(`/fighters/${fighterId}/bouts`, { signal }))
}

// ---------- 관리 (X-Admin-Token 필요) ----------

export function createBout(input: CreateBoutInput) {
  return request(() => client.post<Bout>('/bouts', input))
}

export function recordBoutResult(boutId: number, input: BoutResultInput) {
  return request(() => client.post<Bout>(`/bouts/${boutId}/result`, input))
}

export function cancelBout(boutId: number) {
  return request(() => client.post<Bout>(`/bouts/${boutId}/cancel`))
}
