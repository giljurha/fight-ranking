import type { WeightClassCode } from '@/features/weight-class'

/** UP: 순위가 더 높아야 / DOWN: 더 낮아야 */
export type VoteDirection = 'UP' | 'DOWN'

export interface VoteTally {
  fighterId: number
  name: string
  weightClass: WeightClassCode
  up: number
  down: number
}
