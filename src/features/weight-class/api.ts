import { client, request } from '@/shared/api/client'
import type { WeightClass } from './types'

export function getWeightClasses(signal?: AbortSignal) {
  return request(() => client.get<WeightClass[]>('/weight-classes', { signal }))
}
