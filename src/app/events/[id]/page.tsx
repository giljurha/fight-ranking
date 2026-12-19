import { notFound } from 'next/navigation'
import { EventDetail } from '@/features/archive'

/** /events/{id} — 대회 하나 */
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const n = Number(id)
  if (!Number.isInteger(n) || n <= 0) notFound()
  return <EventDetail id={n} />
}
