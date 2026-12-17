export const WEIGHT_CLASS_CODES = [
  'FLY',
  'BANTAM',
  'FEATHER',
  'LIGHT',
  'WELTER',
  'MIDDLE',
  'LIGHT_HEAVY',
  'HEAVY',
] as const

export type WeightClassCode = (typeof WEIGHT_CLASS_CODES)[number]

export interface WeightClass {
  code: WeightClassCode
  label: string
  /** 상한 체중 (kg). 헤비급은 null */
  limitKg: number | null
}

export function isWeightClassCode(value: unknown): value is WeightClassCode {
  return WEIGHT_CLASS_CODES.some((c) => c === value)
}
