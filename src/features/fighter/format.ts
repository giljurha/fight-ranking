import type { Fighter } from './types'

/** "5승 2패 1무" → 화면에서는 짧게 "5-2-1" */
export function recordText(f: Pick<Fighter, 'recordWins' | 'recordLosses' | 'recordDraws'>) {
  return `${f.recordWins}-${f.recordLosses}-${f.recordDraws}`
}

export function age(birthDate: string | null): number | null {
  if (!birthDate) return null
  const [y, m, d] = birthDate.split('-').map(Number)
  const now = new Date()
  const beforeBirthday = now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)
  return now.getFullYear() - y - (beforeBirthday ? 1 : 0)
}
