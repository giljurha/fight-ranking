'use client'

import Link from 'next/link'
import { useState } from 'react'
import { formatFullDate, formatMonthDay } from '@/shared/lib/format'
import type { ArchiveEvent } from '../types'
import BoutRow from './BoutRow'

/** 처음에 보여 줄 경기 수 (메인이벤트부터) */
const PREVIEW = 5

export default function EventCard({ event, expanded = false }: { event: ArchiveEvent; expanded?: boolean }) {
  const [open, setOpen] = useState(expanded)
  const bouts = open ? event.bouts : event.bouts.slice(0, PREVIEW)
  const hidden = event.bouts.length - bouts.length
  const titles = event.bouts.filter((b) => b.titleFight).length

  return (
    <article className={`event event-${event.promotion}`}>
      <header className="event-head">
        <time className="event-date" dateTime={event.date} title={formatFullDate(event.date)}>
          {formatMonthDay(event.date)}
        </time>
        <div className="event-title">
          <div className="event-meta">
            <span className={`promo promo-${event.promotion}`}>{event.promotionLabel}</span>
            {event.series && <span className="event-series">{event.series}</span>}
          </div>
          <h3>
            <Link href={`/events/${event.id}`}>{event.name}</Link>
          </h3>
          <p className="event-sub">
            {event.venue ?? '장소 미기재'} · {event.bouts.length}경기
            {titles > 0 && ` · 타이틀전 ${titles}`}
          </p>
        </div>
      </header>

      {event.bouts.length === 0 ? (
        <p className="state">경기 기록이 없습니다</p>
      ) : (
        <ol className="bouts">
          {bouts.map((b) => (
            <BoutRow key={b.id} bout={b} />
          ))}
        </ol>
      )}

      <footer className="event-foot">
        {hidden > 0 ? (
          <button type="button" className="more" onClick={() => setOpen(true)}>
            나머지 {hidden}경기 보기
          </button>
        ) : (
          <span />
        )}
        {event.sourceUrl && (
          <a className="source" href={event.sourceUrl} target="_blank" rel="noreferrer">
            출처
          </a>
        )}
      </footer>
    </article>
  )
}
