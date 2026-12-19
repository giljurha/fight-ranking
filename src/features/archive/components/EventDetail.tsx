'use client'

import Link from 'next/link'
import { ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { formatFullDate } from '@/shared/lib/format'
import { useEvent } from '../queries'
import EventCard from './EventCard'

/** 대회 하나 (공유용 주소 /events/{id}). 경기를 모두 펼쳐서 보여 줌 */
export default function EventDetail({ id }: { id: number }) {
  const event = useEvent(id)
  const year = event.data?.date.slice(0, 4)

  return (
    <div className="archive">
      <p className="crumbs">
        <Link href="/">기록</Link>
        {year && (
          <>
            {' / '}
            <Link href={`/?year=${year}`}>{year}</Link>
          </>
        )}
      </p>
      {event.isPending && <Loading />}
      {event.isError && <ErrorMessage error={event.error} />}
      {event.data && (
        <>
          <p className="detail-date">{formatFullDate(event.data.date)}</p>
          <EventCard event={event.data} expanded />
        </>
      )}
    </div>
  )
}
