/** 도메인과 상관없는 표시용 포맷 */

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

/** "2026-11-21" 은 시간대 없는 날짜라 Date 로 바꾸지 않고 숫자로 나눔 (UTC로 읽혀 하루 밀리는 것 방지) */
function parts(isoDate: string) {
  const [y, m, d] = isoDate.split('-').map(Number)
  return { y, m, d, weekday: WEEKDAYS[new Date(y, m - 1, d).getDay()] }
}

/** "2026-11-21" → "11.21 토" */
export function formatMonthDay(isoDate: string) {
  const { m, d, weekday } = parts(isoDate)
  return `${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')} ${weekday}`
}

/** "2026-11-21" → "2026년 11월 21일 (토)" */
export function formatFullDate(isoDate: string) {
  const { y, m, d, weekday } = parts(isoDate)
  return `${y}년 ${m}월 ${d}일 (${weekday})`
}

/** "2026-11-21" → 11 */
export const monthOf = (isoDate: string) => parts(isoDate).m
