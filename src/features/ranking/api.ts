import type { Fighter } from '@/features/fighter'
import type { WeightClassCode } from '@/features/weight-class'
import { client, request } from '@/shared/api/client'

export function getRanking(weightClass: WeightClassCode, signal?: AbortSignal) {
  return request(() => client.get<Fighter[]>('/rankings', { params: { weightClass }, signal }))
}
