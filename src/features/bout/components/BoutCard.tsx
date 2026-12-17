import Link from 'next/link'
import type { ReactNode } from 'react'
import { weightClassLabel } from '@/features/weight-class'
import { formatDateTime, signed } from '@/shared/lib/format'
import { finishText } from '../format'
import type { Bout, BoutCorner } from '../types'

interface Props {
  bout: Bout
  /** 관리 화면 등에서 카드 아래에 붙일 내용 */
  children?: ReactNode
}

function Corner({ corner, side, won }: { corner: BoutCorner; side: 'red' | 'blue'; won: boolean | null }) {
  const delta =
    corner.ratingBefore != null && corner.ratingAfter != null ? corner.ratingAfter - corner.ratingBefore : null
  return (
    <div className={`corner corner-${side}${won === false ? ' lost' : ''}`}>
      <Link href={`/fighters/${corner.fighterId}`} className="corner-name">
        {corner.name}
      </Link>
      <span className="corner-sub">
        {corner.nickname && <>“{corner.nickname}” · </>}
        {corner.gym ?? '소속 없음'}
      </span>
      {delta != null && (
        <span className={`delta ${delta > 0 ? 'up' : delta < 0 ? 'down' : ''}`}>
          {corner.ratingAfter} ({signed(delta)})
        </span>
      )}
    </div>
  )
}

export default function BoutCard({ bout, children }: Props) {
  const completed = bout.status === 'COMPLETED'
  const redWon = completed ? (bout.outcome === 'DRAW' ? null : bout.outcome === 'RED_WIN') : null
  const blueWon = redWon == null ? null : !redWon

  return (
    <article className={`bout-card${bout.status === 'CANCELLED' ? ' cancelled' : ''}`}>
      <header className="bout-meta">
        <span className="pill">{weightClassLabel(bout.weightClass)}</span>
        <time dateTime={bout.scheduledAt}>{formatDateTime(bout.scheduledAt)}</time>
        {bout.eventName && <span className="bout-event">{bout.eventName}</span>}
        {bout.location && <span className="muted">{bout.location}</span>}
      </header>
      <div className="bout-body">
        <Corner corner={bout.red} side="red" won={redWon} />
        <div className="bout-center">
          {completed ? (
            <>
              <strong>{bout.outcome === 'DRAW' ? '무승부' : redWon ? '◀ 승' : '승 ▶'}</strong>
              <span className="muted">{finishText(bout)}</span>
            </>
          ) : bout.status === 'CANCELLED' ? (
            <strong className="muted">취소</strong>
          ) : (
            <strong className="vs">VS</strong>
          )}
        </div>
        <Corner corner={bout.blue} side="blue" won={blueWon} />
      </div>
      {children}
    </article>
  )
}
