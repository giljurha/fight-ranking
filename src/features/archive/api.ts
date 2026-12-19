import { client, request } from '@/shared/api/client'
import type { ArchiveEvent, Promotion, YearSummary } from './types'

export const fetchYears = (promotion: Promotion | null, signal?: AbortSignal) =>
  request(() => client.get<YearSummary[]>('/years', { params: { promotion: promotion ?? undefined }, signal }))

export const fetchEvents = (year: number, promotion: Promotion | null, signal?: AbortSignal) =>
  request(() =>
    client.get<ArchiveEvent[]>('/events', { params: { year, promotion: promotion ?? undefined }, signal }),
  )

export const fetchEvent = (id: number, signal?: AbortSignal) =>
  request(() => client.get<ArchiveEvent>(`/events/${id}`, { signal }))
