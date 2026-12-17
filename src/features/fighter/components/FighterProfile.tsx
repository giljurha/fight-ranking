'use client'

import Link from 'next/link'
import { BoutCard, finishText, RESULT_LABELS, resultFor, useFighterBouts, type Bout } from '@/features/bout'
import { FanVote } from '@/features/vote'
import { useWeightClasses, weightClassLabel } from '@/features/weight-class'
import { formatDate, signed } from '@/shared/lib/format'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { age, recordText } from '../format'
import { useFighter } from '../queries'
import { useRecordFighterView } from '../useRecordFighterView'
import FighterAvatar from '@/shared/ui/FighterAvatar'
import { MatchupVote } from '@/features/matchup'

/** 한 줄 전적: 결과 · 상대 · 방식 · 날짜 · 레이팅 변동 */
function HistoryRow({ bout, fighterId }: { bout: Bout; fighterId: number }) {
  const result = resultFor(bout, fighterId)
  const me = bout.red.fighterId === fighterId ? bout.red : bout.blue
  const opponent = bout.red.fighterId === fighterId ? bout.blue : bout.red
  const delta = me.ratingBefore != null && me.ratingAfter != null ? me.ratingAfter - me.ratingBefore : null

  return (
    <li className="history-row">
      <span className={`result result-${result.toLowerCase()}`}>{RESULT_LABELS[result]}</span>
      <span className="history-who">
        <Link href={`/fighters/${opponent.fighterId}`}>{opponent.name}</Link>
        <span className="muted small">{bout.eventName ?? ''}</span>
      </span>
      <span className="history-method">{finishText(bout)}</span>
      <span className="muted small">{formatDate(bout.scheduledAt)}</span>
      <span className={`delta ${delta == null ? '' : delta > 0 ? 'up' : delta < 0 ? 'down' : ''}`}>
        {delta == null ? '' : signed(delta)}
      </span>
    </li>
  )
}

/** 최근 5경기 승패 */
function Streak({ bouts, fighterId }: { bouts: Bout[]; fighterId: number }) {
  const recent = bouts.filter((b) => b.status === 'COMPLETED').slice(0, 5)
  if (recent.length === 0) return null
  return (
    <div className="streak" aria-label="최근 5경기">
      {recent.map((b) => {
        const r = resultFor(b, fighterId)
        return (
          <span key={b.id} className={`result result-${r.toLowerCase()}`}>
            {RESULT_LABELS[r]}
          </span>
        )
      })}
    </div>
  )
}

export default function FighterProfile({ id }: { id: number }) {
  const { data: weightClasses } = useWeightClasses()
  const fighter = useFighter(id)
  const bouts = useFighterBouts(id)
  useRecordFighterView(id)

  if (fighter.isPending) return <Loading />
  if (fighter.error) return <ErrorMessage error={fighter.error} />
  const f = fighter.data
  const fighterAge = age(f.birthDate)
  const all = bouts.data ?? []
  const upcoming = all.filter((b) => b.status === 'SCHEDULED').reverse()
  const history = all.filter((b) => b.status === 'COMPLETED')

  return (
    <>
      <section className={f.active ? 'profile' : 'profile inactive'}>
        <FighterAvatar id={f.id} name={f.name} src={f.imageUrl} className="profile-avatar" />
        <div className="profile-main">
          <span className="pill">{weightClassLabel(f.weightClass, weightClasses)}</span>
          <h1>
            {f.name}
            {f.nickname && <span className="profile-nick"> “{f.nickname}”</span>}
          </h1>
          <p className="muted">
            {[f.gym ?? '소속 없음', fighterAge != null && `${fighterAge}세`, f.heightCm && `${f.heightCm}cm`]
              .filter(Boolean)
              .join(' · ')}
            {!f.active && ' · 은퇴/휴면'}
            {/* 조회수 기능 전 백엔드가 떠 있으면 값이 없으므로 그때는 숨김 */}
            {f.viewCount != null && ` · 조회 ${f.viewCount.toLocaleString()}`}
          </p>
          {f.bio && <p className="profile-bio">{f.bio}</p>}
          <Streak bouts={all} fighterId={id} />
        </div>
        <dl className="profile-stats">
          <div>
            <dt>순위</dt>
            <dd>{f.rank ? `${f.rank}위` : '-'}</dd>
          </div>
          <div>
            <dt>레이팅</dt>
            <dd>{f.rating}</dd>
          </div>
          <div>
            <dt>전적</dt>
            <dd>{recordText(f)}</dd>
          </div>
          <div>
            <dt>승률</dt>
            <dd>
              {f.recordWins + f.recordLosses + f.recordDraws > 0
                ? `${Math.round((f.recordWins / (f.recordWins + f.recordLosses + f.recordDraws)) * 100)}%`
                : '-'}
            </dd>
          </div>
        </dl>
      </section>

      {f.active && <FanVote fighterId={id} name={f.name} />}

      {f.active && <MatchupVote fighterId={id} name={f.name} weightClass={f.weightClass} rating={f.rating} />}

      {bouts.error && <ErrorMessage error={bouts.error} />}

      {upcoming.length > 0 && (
        <section className="section">
          <h2>예정 경기</h2>
          <div className="bout-list">
            {upcoming.map((b) => (
              <BoutCard key={b.id} bout={b} />
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <h2>전적</h2>
        {bouts.isPending ? (
          <Loading />
        ) : history.length === 0 ? (
          <Empty>아직 치른 경기가 없습니다.</Empty>
        ) : (
          <ul className="history">
            {history.map((b) => (
              <HistoryRow key={b.id} bout={b} fighterId={id} />
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
