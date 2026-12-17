import type { WeightClassCode } from '@/features/weight-class'

/** 소속 단체. 직접 등록한 선수는 null */
export type Organization = 'BLACK_COMBAT' | 'ZFN'

export interface Fighter {
  id: number
  name: string
  nickname: string | null
  gym: string | null
  weightClass: WeightClassCode
  heightCm: number | null
  /** yyyy-MM-dd */
  birthDate: string | null
  bio: string | null
  active: boolean
  organization: Organization | null
  /** 선수 이미지 주소. 없으면 이니셜 아바타 */
  imageUrl: string | null
  rating: number
  recordWins: number
  recordLosses: number
  recordDraws: number
  /** 체급 내 순위. 목록 검색 결과와 비활성 선수는 null */
  rank: number | null
  /** 상세 페이지 조회수 */
  viewCount: number
}

export interface FighterInput {
  name: string
  nickname?: string | null
  gym?: string | null
  weightClass: WeightClassCode
  heightCm?: number | null
  birthDate?: string | null
  bio?: string | null
  active?: boolean
  organization?: Organization | null
  /** http(s):// 주소 또는 / 로 시작하는 경로 */
  imageUrl?: string | null
}
