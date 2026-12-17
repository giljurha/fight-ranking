import type { Bout, BoutMethod } from './types'

export const METHOD_LABELS: Record<BoutMethod, string> = {
  KO_TKO: 'KO/TKO',
  SUBMISSION: '서브미션',
  DECISION: '판정',
  DQ: '실격',
  OTHER: '기타',
}

/** "KO/TKO · 2R" */
export function finishText(bout: Bout) {
  if (!bout.method) return ''
  return bout.endRound ? `${METHOD_LABELS[bout.method]} · ${bout.endRound}R` : METHOD_LABELS[bout.method]
}

/** 한 선수 입장에서 본 경기 결과 */
export type PerspectiveResult = 'WIN' | 'LOSS' | 'DRAW' | 'SCHEDULED' | 'CANCELLED'

export function resultFor(bout: Bout, fighterId: number): PerspectiveResult {
  if (bout.status !== 'COMPLETED') return bout.status
  if (bout.outcome === 'DRAW') return 'DRAW'
  const isRed = bout.red.fighterId === fighterId
  return (bout.outcome === 'RED_WIN') === isRed ? 'WIN' : 'LOSS'
}

export const RESULT_LABELS: Record<PerspectiveResult, string> = {
  WIN: '승',
  LOSS: '패',
  DRAW: '무',
  SCHEDULED: '예정',
  CANCELLED: '취소',
}
