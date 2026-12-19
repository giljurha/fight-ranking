import type { Bout, BoutMethod, Promotion } from './types'

export const PROMOTIONS: { code: Promotion; label: string }[] = [
  { code: 'ROAD_FC', label: 'ROAD FC' },
  { code: 'BLACK_COMBAT', label: '블랙컴뱃' },
  { code: 'ZFN', label: 'ZFN' },
]

export const isPromotion = (v: unknown): v is Promotion => PROMOTIONS.some((p) => p.code === v)

export const METHOD_LABEL: Record<BoutMethod, string> = {
  KO_TKO: 'KO/TKO',
  SUBMISSION: '서브미션',
  DECISION: '판정',
  DQ: '반칙패',
  OTHER: '기타',
}

/** 결과 칩에 들어갈 짧은 말 */
export function resultTag(bout: Bout): string {
  if (bout.outcome === 'DRAW') return '무승부'
  if (bout.outcome === 'NO_CONTEST') return '무효'
  if (bout.outcome === null) return '결과 미기재'
  return bout.method ? METHOD_LABEL[bout.method] : '승'
}

/** "리어 네이키드 초크 · 1R 2:38" */
export function resultDetail(bout: Bout): string {
  const when = bout.round ? `${bout.round}R${bout.time ? ` ${bout.time}` : ''}` : null
  // KO/TKO 띠에 "KO" 만 적힌 경우 칩과 겹치므로 생략
  const detail = bout.methodDetail && !/^T?KO$/i.test(bout.methodDetail) ? bout.methodDetail : null
  return [detail, when].filter(Boolean).join(' · ')
}
