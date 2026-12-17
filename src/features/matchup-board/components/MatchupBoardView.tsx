'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useSyncExternalStore } from 'react'
import { useRanking } from '@/features/ranking'
import { useWeightClasses, weightClassLabel, WeightClassTabs, type WeightClassCode } from '@/features/weight-class'
import FighterAvatar from '@/shared/ui/FighterAvatar'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { useMatchupBoard, useVotePair } from '../queries'
import type { MatchupPair } from '../types'

// 같은 브라우저에서 한 대진에 한 번만 투표하도록 기억만 해 둠 ["작은id-큰id", ...] (로그인 없음)
const KEY = 'fight-pair-votes'

const pairKey = (x: number, y: number) => (x < y ? `${x}-${y}` : `${y}-${x}`)

function loadVoted(): string {
  try {
    return localStorage.getItem(KEY) ?? '[]'
  } catch {
    return '[]'
  }
}

function saveVoted(key: string) {
  try {
    const list = JSON.parse(loadVoted()) as string[]
    if (!list.includes(key)) localStorage.setItem(KEY, JSON.stringify([...list, key]))
  } catch {
    // 저장이 막힌 환경(시크릿 창 등)에서도 이번 화면에서는 투표 완료로 보여 줌
  }
}

/** 다른 탭에서 투표하면 이 탭도 따라 바뀌도록 */
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

function PairRow({
  pair,
  place,
  totalVotes,
  mine,
  onPick,
}: {
  pair: MatchupPair
  place: number
  totalVotes: number
  mine: boolean
  onPick: () => void
}) {
  const percent = totalVotes > 0 ? Math.round((pair.votes / totalVotes) * 100) : 0
  return (
    <li className={mine ? 'board-row mine' : 'board-row'}>
      <span className="board-place">{place}</span>
      <button type="button" className="board-pair" onClick={onPick} title="이 대진을 위 칸에 불러오기">
        <span className="board-side">
          <FighterAvatar id={pair.a.id} name={pair.a.name} src={pair.a.imageUrl} className="board-avatar" />
          <span className="board-name">{pair.a.name}</span>
        </span>
        <span className="board-vs">VS</span>
        <span className="board-side right">
          <span className="board-name">{pair.b.name}</span>
          <FighterAvatar id={pair.b.id} name={pair.b.name} src={pair.b.imageUrl} className="board-avatar" />
        </span>
      </button>
      <span className="board-count">
        <b>{pair.votes.toLocaleString()}표</b>
        <span className="muted small">{percent}%</span>
      </span>
      <span className="board-bar" aria-hidden>
        <span style={{ width: `${percent}%` }} />
      </span>
      {mine && <span className="pill board-mine">내 표</span>}
    </li>
  )
}

/** 붙여봐: 체급 → 선수 둘 → 붙여봐 → 대진 순위 */
export default function MatchupBoardView({ weightClass }: { weightClass: WeightClassCode }) {
  const router = useRouter()
  const { data: weightClasses } = useWeightClasses()
  const ranking = useRanking(weightClass)
  const board = useMatchupBoard(weightClass)
  const vote = useVotePair(weightClass)

  // 체급을 바꾸면 고른 선수를 비움 (다른 체급 선수끼리는 붙일 수 없음)
  const [picked, setPicked] = useState<{ wc: WeightClassCode; a: number | null; b: number | null }>({
    wc: weightClass,
    a: null,
    b: null,
  })
  const a = picked.wc === weightClass ? picked.a : null
  const b = picked.wc === weightClass ? picked.b : null
  const setA = (id: number | null) => setPicked({ wc: weightClass, a: id, b })
  const setB = (id: number | null) => setPicked({ wc: weightClass, a, b: id })

  // localStorage는 브라우저에만 있으므로 서버 렌더링 때는 빈 목록
  const votedRaw = useSyncExternalStore(subscribe, loadVoted, () => '[]')
  const [justVoted, setJustVoted] = useState<string[]>([])
  const voted = new Set([...(JSON.parse(votedRaw) as string[]), ...justVoted])

  const label = weightClassLabel(weightClass, weightClasses)
  const fighters = ranking.data ?? []
  const nameOf = (id: number | null) => fighters.find((f) => f.id === id)?.name
  const same = a != null && a === b
  const current = a != null && b != null && !same ? pairKey(a, b) : null
  const already = current != null && voted.has(current)

  function submit() {
    if (a == null || b == null || same) return
    vote.mutate(
      { a, b },
      {
        onSuccess: () => {
          const key = pairKey(a, b)
          saveVoted(key)
          setJustVoted((list) => [...list, key])
        },
      },
    )
  }

  function option(id: number | null, onChange: (id: number | null) => void, other: number | null, side: string) {
    return (
      <select
        className="butyeo-select"
        aria-label={`${side} 선수`}
        value={id ?? ''}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
      >
        <option value="">{side} 선수 고르기</option>
        {fighters.map((f) => (
          <option key={f.id} value={f.id} disabled={f.id === other}>
            {f.rank}위 {f.name}
            {f.nickname ? ` “${f.nickname}”` : ''}
          </option>
        ))}
      </select>
    )
  }

  return (
    <>
      <div className="page-head butyeo-head">
        <h1>
          붙여봐 <span className="butyeo-slogan">보고 싶은 경기, 팬이 정한다</span>
        </h1>
        <p className="muted">댓글로 흩어지는 &ldquo;둘이 붙여 봐라&rdquo;를 한곳에 모아요. 선수 둘을 고르고 붙여봐를 눌러 주세요.</p>
      </div>

      <WeightClassTabs
        value={weightClass}
        onChange={(code) => router.replace(`/matchups?weight=${code}`, { scroll: false })}
      />

      <section className="card butyeo-picker" aria-label="대진 고르기">
        {ranking.isPending ? (
          <Loading />
        ) : ranking.error ? (
          <ErrorMessage error={ranking.error} />
        ) : fighters.length < 2 ? (
          <Empty>이 체급에는 붙일 선수가 아직 부족합니다.</Empty>
        ) : (
          <>
            <div className="butyeo-row">
              {option(a, setA, b, '왼쪽')}
              <span className="butyeo-vs">VS</span>
              {option(b, setB, a, '오른쪽')}
            </div>
            <button
              type="button"
              className="butyeo-go"
              disabled={current == null || already || vote.isPending}
              onClick={submit}
            >
              {already ? '이미 붙였어요' : vote.isPending ? '붙이는 중…' : '붙여봐!'}
            </button>
            <p className="muted small butyeo-hint">
              {already
                ? `${nameOf(a)} vs ${nameOf(b)}에 투표했어요. 아래 순위에서 확인하세요.`
                : '로그인 없이 대진마다 한 번 투표할 수 있어요.'}
            </p>
            {vote.error && <p className="form-error">{vote.error.message}</p>}
          </>
        )}
      </section>

      <section className="card" aria-label="인기 대진 순위">
        <h2>
          {label} 인기 대진
          {board.data && board.data.totalVotes > 0 && (
            <span className="muted small"> · 총 {board.data.totalVotes.toLocaleString()}표</span>
          )}
        </h2>
        {board.isPending ? (
          <Loading />
        ) : board.error ? (
          <ErrorMessage error={board.error} />
        ) : board.data.pairs.length === 0 ? (
          <Empty>아직 표가 없어요. 첫 대진을 붙여 보세요!</Empty>
        ) : (
          <ol className="board-list">
            {board.data.pairs.map((p, i) => (
              <PairRow
                key={pairKey(p.a.id, p.b.id)}
                pair={p}
                place={i + 1}
                totalVotes={board.data.totalVotes}
                mine={voted.has(pairKey(p.a.id, p.b.id))}
                onPick={() => setPicked({ wc: weightClass, a: p.a.id, b: p.b.id })}
              />
            ))}
          </ol>
        )}
        <p className="muted small board-note">
          선수 상세 페이지의 &ldquo;누구랑 붙으면 좋을까요?&rdquo; 표도 함께 셉니다. 실제 경기는 단체가 정해요.{' '}
          <Link href={`/?weight=${weightClass}`}>{label} 랭킹 보기</Link>
        </p>
      </section>
    </>
  )
}
