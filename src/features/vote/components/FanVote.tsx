'use client'

import { useState, useSyncExternalStore } from 'react'
import { useVoteFighter } from '../queries'
import type { VoteDirection } from '../types'

// 같은 브라우저에서 같은 선수에게 여러 번 누르지 않도록 기억만 해 둠 (로그인 없음, 서버에는 방향만 보냄)
const KEY = 'fight-fan-votes'

function loadVotes(): Record<string, VoteDirection> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, VoteDirection>
  } catch {
    return {}
  }
}

function saveVote(fighterId: number, direction: VoteDirection) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...loadVotes(), [fighterId]: direction }))
  } catch {
    // 저장이 막힌 환경(시크릿 창 등)에서도 이번 화면에서는 투표 완료로 보여 줌
  }
}

/** 다른 탭에서 투표하면 이 탭도 따라 바뀌도록 */
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

const LABELS: Record<VoteDirection, string> = { UP: '더 높아야 한다', DOWN: '더 낮아야 한다' }

/** "이 선수 순위, 어떻게 생각해요?" 팬 투표. 결과는 공개하지 않고 관리 화면에서만 봄 */
export default function FanVote({ fighterId, name }: { fighterId: number; name: string }) {
  const vote = useVoteFighter(fighterId)
  // localStorage는 브라우저에만 있으므로 서버 렌더링 때는 null
  const saved = useSyncExternalStore(
    subscribe,
    () => loadVotes()[fighterId] ?? null,
    () => null,
  )
  // 방금 누른 표 (저장이 막힌 환경에서도 보여 주려고 따로 둠)
  const [justVoted, setJustVoted] = useState<VoteDirection | null>(null)
  const voted = justVoted ?? saved

  function submit(direction: VoteDirection) {
    vote.mutate(direction, {
      onSuccess: () => {
        saveVote(fighterId, direction)
        setJustVoted(direction)
      },
    })
  }

  return (
    <section className="card fan-vote" aria-label="팬 투표">
      <h2>{name} 선수, 지금 순위가 맞나요?</h2>
      {voted ? (
        <p className="fan-vote-done">
          투표했어요: <b>{LABELS[voted]}</b>
        </p>
      ) : (
        <>
          <p className="muted small">전적 순위와 별개로 팬 생각을 모아요. 로그인 없이 한 번만 누르면 돼요.</p>
          <div className="fan-vote-buttons">
            {(['UP', 'DOWN'] as const).map((d) => (
              <button
                key={d}
                type="button"
                className={d === 'UP' ? 'primary' : undefined}
                disabled={vote.isPending}
                onClick={() => submit(d)}
              >
                {d === 'UP' ? '▲ ' : '▼ '}
                {LABELS[d]}
              </button>
            ))}
          </div>
          {vote.error && <p className="form-error">{vote.error.message}</p>}
        </>
      )}
    </section>
  )
}
