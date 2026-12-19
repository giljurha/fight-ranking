/** 백엔드 archive 모듈 응답 (ArchiveDtos.kt 와 같은 모양) */

export type Promotion = 'ROAD_FC' | 'BLACK_COMBAT' | 'ZFN'

/** A_WIN: a 코너가 승자 (승자는 항상 a). null: 공식 사이트에 결과가 적혀 있지 않음 */
export type BoutOutcome = 'A_WIN' | 'DRAW' | 'NO_CONTEST'
export type BoutMethod = 'KO_TKO' | 'SUBMISSION' | 'DECISION' | 'DQ' | 'OTHER'

export interface YearSummary {
  year: number
  eventCount: number
  boutCount: number
}

export interface Corner {
  name: string
  nameEn: string | null
  nickname: string | null
}

export interface Bout {
  id: number
  /** 1이 첫 경기, 가장 큰 값이 메인이벤트 */
  order: number
  label: string | null
  weightClass: string | null
  titleFight: boolean
  mainEvent: boolean
  a: Corner
  b: Corner
  outcome: BoutOutcome | null
  method: BoutMethod | null
  methodDetail: string | null
  round: number | null
  time: string | null
}

export interface ArchiveEvent {
  id: number
  promotion: Promotion
  promotionLabel: string
  series: string | null
  name: string
  /** "2026-11-21" */
  date: string
  venue: string | null
  sourceUrl: string | null
  /** 메인이벤트가 맨 앞 */
  bouts: Bout[]
}
