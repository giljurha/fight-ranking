/** 도메인과 상관없는 표시용 포맷 */

/** ISO 시각 → "2026. 11. 28. (토) 오후 7:00" */
export function formatDateTime(value: string) {
  return new Date(value).toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  })
}

export function signed(n: number) {
  return n > 0 ? `+${n}` : String(n)
}

export const emptyToNull = (v: string) => (v.trim() === '' ? null : v.trim())
