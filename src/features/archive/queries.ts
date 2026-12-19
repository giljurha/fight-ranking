import { useQuery } from '@tanstack/react-query'
import { fetchEvent, fetchEvents, fetchYears } from './api'
import type { Promotion } from './types'

// 지난 기록이라 자주 바뀌지 않음. 서버 재시작(파일 추가) 전까지는 그대로
const STALE = 10 * 60_000

export const archiveKeys = {
  years: (promotion: Promotion | null) => ['archive', 'years', promotion] as const,
  events: (year: number, promotion: Promotion | null) => ['archive', 'events', year, promotion] as const,
  event: (id: number) => ['archive', 'event', id] as const,
}

export function useYears(promotion: Promotion | null) {
  return useQuery({
    queryKey: archiveKeys.years(promotion),
    queryFn: ({ signal }) => fetchYears(promotion, signal),
    staleTime: STALE,
  })
}

export function useEvents(year: number | null, promotion: Promotion | null) {
  return useQuery({
    queryKey: archiveKeys.events(year ?? 0, promotion),
    queryFn: ({ signal }) => fetchEvents(year!, promotion, signal),
    enabled: year !== null,
    staleTime: STALE,
  })
}

export function useEvent(id: number) {
  return useQuery({
    queryKey: archiveKeys.event(id),
    queryFn: ({ signal }) => fetchEvent(id, signal),
    staleTime: STALE,
  })
}
