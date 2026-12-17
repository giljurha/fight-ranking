import type { WeightClassCode } from '@/features/weight-class'

/** SCHEDULED: 예정 / COMPLETED: 결과 입력됨 / CANCELLED: 취소 */
export type BoutStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'
export type BoutOutcome = 'RED_WIN' | 'BLUE_WIN' | 'DRAW'
export type BoutMethod = 'KO_TKO' | 'SUBMISSION' | 'DECISION' | 'DQ' | 'OTHER'

export interface BoutCorner {
  fighterId: number
  name: string
  nickname: string | null
  gym: string | null
  /** 결과 입력 전·후 레이팅. 예정 경기는 null */
  ratingBefore: number | null
  ratingAfter: number | null
}

export interface Bout {
  id: number
  weightClass: WeightClassCode
  scheduledAt: string
  eventName: string | null
  location: string | null
  status: BoutStatus
  red: BoutCorner
  blue: BoutCorner
  outcome: BoutOutcome | null
  method: BoutMethod | null
  endRound: number | null
  completedAt: string | null
}

export interface CreateBoutInput {
  redFighterId: number
  blueFighterId: number
  weightClass?: WeightClassCode | null
  /** ISO 시각 */
  scheduledAt: string
  eventName?: string | null
  location?: string | null
}

export interface BoutResultInput {
  outcome: BoutOutcome
  method: BoutMethod
  endRound?: number | null
}
