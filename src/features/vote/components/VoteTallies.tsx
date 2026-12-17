'use client'

import Link from 'next/link'
import { useWeightClasses, weightClassLabel } from '@/features/weight-class'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { useVoteTallies } from '../queries'

/** 팬 투표 수. 공개 화면에는 결과가 없고 관리 화면에서만 봄 (가설: 팬은 랭킹 페이지를 보면 투표할 것이다) */
export default function VoteTallies() {
  const { data: weightClasses } = useWeightClasses()
  const { data: tallies, isPending, error } = useVoteTallies()
  const total = (tallies ?? []).reduce((sum, t) => sum + t.up + t.down, 0)

  return (
    <section className="section">
      <h2>팬 투표</h2>
      <p className="muted small">전체 {total}표 · ▲ 순위가 더 높아야 / ▼ 더 낮아야. 레이팅에는 반영되지 않습니다.</p>
      {isPending ? (
        <Loading />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : tallies.length === 0 ? (
        <Empty>아직 투표가 없습니다.</Empty>
      ) : (
        <table className="vote-table">
          <thead>
            <tr>
              <th>선수</th>
              <th>체급</th>
              <th>▲</th>
              <th>▼</th>
            </tr>
          </thead>
          <tbody>
            {tallies.map((t) => (
              <tr key={t.fighterId}>
                <td>
                  <Link href={`/fighters/${t.fighterId}`}>{t.name}</Link>
                </td>
                <td>{weightClassLabel(t.weightClass, weightClasses)}</td>
                <td>{t.up}</td>
                <td>{t.down}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
