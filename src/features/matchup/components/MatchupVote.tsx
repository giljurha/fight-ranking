'use client'

import Link from 'next/link'
import { useDeferredValue, useState, useSyncExternalStore } from 'react'
import { signed } from '@/shared/lib/format'
import FighterAvatar from '@/shared/ui/FighterAvatar'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { useMatchups, useOpponentSearch, useVoteMatchup } from '../queries'
import type { MatchupCandidate, OpponentSearchResult } from '../types'

// 같은 브라우저에서 한 선수에 한 번만 투표하도록 기억만 해 둠 { 선수 id: 고른 상대 id } (로그인 없음)
const KEY = 'fight-matchup-votes'

function loadVotes(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, number>
  } catch {
    return {}
  }
}

function saveVote(fighterId: number, opponentId: number) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...loadVotes(), [fighterId]: opponentId }))
  } catch {
    // 저장이 막힌 환경(시크릿 창 등)에서도 이번 화면에서는 투표 완료로 보여 줌
  }
}

/** 다른 탭에서 투표하면 이 탭도 따라 바뀌도록 */
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

function CandidateRow({
  c,
  totalVotes,
  mine,
  canVote,
  pending,
  onVote,
}: {
  c: MatchupCandidate
  totalVotes: number
  mine: boolean
  canVote: boolean
  pending: boolean
  onVote: () => void
}) {
  const percent = totalVotes > 0 ? Math.round((c.votes / totalVotes) * 100) : 0
  return (
    <li className={mine ? 'matchup-row mine' : 'matchup-row'}>
      <FighterAvatar id={c.fighterId} name={c.name} src={c.imageUrl} className="matchup-avatar" />
      <span className="matchup-who">
        <Link href={`/fighters/${c.fighterId}`} className="matchup-name">
          {c.name}
          {c.nickname && <span className="muted small"> “{c.nickname}”</span>}
        </Link>
        <span className="muted small">
          {[
            c.rank ? `${c.rank}위` : null,
            `${c.rating} (${c.ratingDiff === 0 ? '동일' : signed(c.ratingDiff)})`,
            `${c.recordWins}-${c.recordLosses}-${c.recordDraws}`,
          ]
            .filter(Boolean)
            .join(' · ')}
        </span>
        <span className="matchup-bar" aria-hidden>
          <span style={{ width: `${percent}%` }} />
        </span>
      </span>
      <span className="matchup-count">
        <b>{c.votes.toLocaleString()}</b>
        <span className="muted small">{percent}%</span>
      </span>
      {canVote ? (
        <button type="button" disabled={pending} onClick={onVote}>
          투표
        </button>
      ) : (
        mine && <span className="pill">내 선택</span>
      )}
    </li>
  )
}

/** 검색 결과를 후보 줄과 같은 모양으로. 표 수는 이미 집계된 후보에 있으면 그 값 */
function toCandidate(f: OpponentSearchResult, myRating: number, votes: number): MatchupCandidate {
  return {
    fighterId: f.id,
    name: f.name,
    nickname: f.nickname,
    imageUrl: f.imageUrl,
    rating: f.rating,
    ratingDiff: f.rating - myRating,
    rank: f.rank,
    recordWins: f.recordWins,
    recordLosses: f.recordLosses,
    recordDraws: f.recordDraws,
    votes,
  }
}

const SEARCH_LIMIT = 10

/** "이 선수, 누구랑 붙으면 좋을까요?" 추천 후보 + 이름 검색 + 팬 투표. 결과는 공개 */
export default function MatchupVote({
  fighterId,
  name,
  weightClass,
  rating,
}: {
  fighterId: number
  name: string
  weightClass: string
  rating: number
}) {
  const { data, isPending, error } = useMatchups(fighterId)
  const vote = useVoteMatchup(fighterId)
  const [q, setQ] = useState('')
  // 입력할 때마다 요청하지 않도록 한 박자 늦춤
  const query = useDeferredValue(q.trim())
  const search = useOpponentSearch(weightClass, query)
  // localStorage는 브라우저에만 있으므로 서버 렌더링 때는 null
  const saved = useSyncExternalStore(
    subscribe,
    () => loadVotes()[fighterId] ?? null,
    () => null,
  )
  // 방금 누른 표 (저장이 막힌 환경에서도 보여 주려고 따로 둠)
  const [justVoted, setJustVoted] = useState<number | null>(null)
  const voted = justVoted ?? saved

  function submit(opponentId: number) {
    vote.mutate(opponentId, {
      onSuccess: () => {
        saveVote(fighterId, opponentId)
        setJustVoted(opponentId)
        // 검색으로 고른 상대도 집계(후보 목록)에 나오므로 목록으로 돌아감
        setQ('')
      },
    })
  }

  return (
    <section className="card matchup" aria-label="대진 희망 투표">
      <h2>{name} 선수, 누구랑 붙으면 좋을까요?</h2>
      <p className="muted small">
        같은 체급에서 레이팅이 비슷하고 아직 맞붙지 않은 선수예요.{' '}
        {voted ? '투표해 주셔서 고마워요.' : '보고 싶은 대진에 한 번 투표할 수 있어요.'}
        {data && data.totalVotes > 0 && ` · 총 ${data.totalVotes.toLocaleString()}표`}
      </p>
      {voted == null && (
        <input
          type="search"
          className="matchup-search"
          placeholder="추천에 없는 선수를 이름으로 찾기"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      )}
      {voted == null && query ? (
        // 검색 중: 같은 체급의 활동 선수 (자기 자신 제외)
        search.isPending ? (
          <Loading />
        ) : search.error ? (
          <ErrorMessage error={search.error} />
        ) : (
          (() => {
            const votesById = new Map(data?.candidates.map((c) => [c.fighterId, c.votes]))
            const results = search.data
              .filter((f) => f.id !== fighterId && f.active)
              .slice(0, SEARCH_LIMIT)
              .map((f) => toCandidate(f, rating, votesById.get(f.id) ?? 0))
            return results.length === 0 ? (
              <Empty>같은 체급에서 찾는 선수가 없습니다.</Empty>
            ) : (
              <ul className="matchup-list">
                {results.map((c) => (
                  <CandidateRow
                    key={c.fighterId}
                    c={c}
                    totalVotes={data?.totalVotes ?? 0}
                    mine={false}
                    canVote
                    pending={vote.isPending}
                    onVote={() => submit(c.fighterId)}
                  />
                ))}
              </ul>
            )
          })()
        )
      ) : isPending ? (
        <Loading />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : data.candidates.length === 0 ? (
        <Empty>추천할 상대가 없습니다.</Empty>
      ) : (
        <ul className="matchup-list">
          {data.candidates.map((c) => (
            <CandidateRow
              key={c.fighterId}
              c={c}
              totalVotes={data.totalVotes}
              mine={voted === c.fighterId}
              canVote={voted == null}
              pending={vote.isPending}
              onVote={() => submit(c.fighterId)}
            />
          ))}
        </ul>
      )}
      {vote.error && <p className="form-error">{vote.error.message}</p>}
    </section>
  )
}
