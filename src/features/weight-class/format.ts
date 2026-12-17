import type { WeightClass, WeightClassCode } from './types'

/** 서버에서 체급을 받기 전에도 라벨을 보여줄 수 있도록 */
const FALLBACK_LABELS: Record<WeightClassCode, string> = {
  FLY: '플라이급',
  BANTAM: '밴텀급',
  FEATHER: '페더급',
  LIGHT: '라이트급',
  WELTER: '웰터급',
  MIDDLE: '미들급',
  LIGHT_HEAVY: '라이트헤비급',
  HEAVY: '헤비급',
}

export function weightClassLabel(code: WeightClassCode, list?: WeightClass[]) {
  return list?.find((w) => w.code === code)?.label ?? FALLBACK_LABELS[code]
}

export function weightLimitText(wc: WeightClass) {
  return wc.limitKg == null ? '상한 없음' : `~${wc.limitKg}kg`
}
