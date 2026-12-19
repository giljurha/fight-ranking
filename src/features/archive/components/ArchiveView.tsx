'use client'

import Link from 'next/link'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { monthOf } from '@/shared/lib/format'
import { PROMOTIONS } from '../format'
import { useEvents, useYears } from '../queries'
import type { ArchiveEvent, Promotion } from '../types'
import EventCard from './EventCard'

/** 주소에 연도·단체를 남겨서 공유·뒤로 가기가 되게 */
function hrefFor(year: number | null, promotion: Promotion | null) {
  const q = new URLSearchParams()
  if (year) q.set('year', String(year))
  if (promotion) q.set('promotion', promotion)
  const s = q.toString()
  return s ? `/?${s}` : '/'
}

function byMonth(events: ArchiveEvent[]) {
  const groups: { month: number; events: ArchiveEvent[] }[] = []
  for (const e of events) {
    const m = monthOf(e.date)
    const last = groups.at(-1)
    if (last?.month === m) last.events.push(e)
    else groups.push({ month: m, events: [e] })
  }
  return groups
}

/** 연도별 타임라인: 연도 → 월 → 대회 → 경기 */
export default function ArchiveView({ year, promotion }: { year: number | null; promotion: Promotion | null }) {
  const years = useYears(promotion)
  // 연도를 고르지 않았으면 가장 최근 연도
  const activeYear = year ?? years.data?.[0]?.year ?? null
  const events = useEvents(activeYear, promotion)
  const totals = years.data?.reduce(
    (acc, y) => ({ events: acc.events + y.eventCount, bouts: acc.bouts + y.boutCount }),
    { events: 0, bouts: 0 },
  )
  const current = years.data?.find((y) => y.year === activeYear)

  return (
    <div className="archive">
      <section className="hero">
        <p className="hero-kicker">KOREA FIGHT ARCHIVE</p>
        <h1>한국에서 열린 격투 대회 기록</h1>
        <p className="hero-sub">
          ROAD FC · 블랙컴뱃 · ZFN 공식 사이트에 남아 있는 결과를 연도별로 모았습니다.
          {totals && totals.events > 0 && (
            <>
              {' '}
              지금까지 <b>{totals.events}개 대회</b>, <b>{totals.bouts}경기</b>.
            </>
          )}
        </p>
      </section>

      <nav className="filters" aria-label="단체">
        <Link href={hrefFor(year, null)} className={promotion === null ? 'pill active' : 'pill'}>
          전체
        </Link>
        {PROMOTIONS.map((p) => (
          <Link
            key={p.code}
            href={hrefFor(null, p.code)}
            className={promotion === p.code ? 'pill active' : 'pill'}
          >
            {p.label}
          </Link>
        ))}
      </nav>

      <div className="timeline-layout">
        <nav className="years" aria-label="연도">
          {years.isPending && <Loading />}
          {years.isError && <ErrorMessage error={years.error} />}
          {years.data?.map((y) => (
            <Link
              key={y.year}
              href={hrefFor(y.year, promotion)}
              className={y.year === activeYear ? 'year active' : 'year'}
              aria-current={y.year === activeYear ? 'page' : undefined}
            >
              <span className="year-num">{y.year}</span>
              <span className="year-count">{y.eventCount}개 대회</span>
            </Link>
          ))}
        </nav>

        <section className="timeline">
          {years.data?.length === 0 && (
            <Empty>
              {promotion === 'ZFN'
                ? '아직 모은 ZFN 대회가 없습니다 (공식 사이트에 접속되지 않아 수집 대기 중)'
                : '아직 모은 대회가 없습니다'}
            </Empty>
          )}
          {activeYear !== null && (
            <header className="timeline-head">
              <h2>{activeYear}</h2>
              {current && (
                <p>
                  {current.eventCount}개 대회 · {current.boutCount}경기
                </p>
              )}
            </header>
          )}
          {events.isPending && activeYear !== null && <Loading />}
          {events.isError && <ErrorMessage error={events.error} />}
          {events.data?.length === 0 && <Empty>이 해에 열린 대회 기록이 없습니다</Empty>}
          {events.data &&
            byMonth(events.data).map((g) => (
              <div key={g.month} className="month">
                <h3 className="month-label">{g.month}월</h3>
                <div className="month-events">
                  {g.events.map((e) => (
                    <EventCard key={e.id} event={e} />
                  ))}
                </div>
              </div>
            ))}
        </section>
      </div>
    </div>
  )
}
