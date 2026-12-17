'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { recordText } from '@/features/fighter'
import { useWeightClasses, weightClassLabel, WeightClassTabs, type WeightClassCode } from '@/features/weight-class'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { useRanking } from '../queries'
import ChampionCard from './ChampionCard'

export default function RankingView({ weightClass }: { weightClass: WeightClassCode }) {
  const router = useRouter()
  const { data: weightClasses } = useWeightClasses()
  const { data: ranking, isPending, error } = useRanking(weightClass)
  const [champion, ...rest] = ranking ?? []

  return (
    <>
      <div className="page-head">
        <h1>{weightClassLabel(weightClass, weightClasses)} 랭킹</h1>
        <p className="muted">경기 결과에 따라 Elo 레이팅으로 매겨집니다. KO·서브미션 승리는 점수가 더 많이 오릅니다.</p>
      </div>

      <WeightClassTabs value={weightClass} onChange={(code) => router.replace(`/?weight=${code}`, { scroll: false })} />

      {isPending ? (
        <Loading />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : !champion ? (
        <Empty>이 체급에 등록된 선수가 없습니다.</Empty>
      ) : (
        <>
          <ChampionCard fighter={champion} />
          {rest.length > 0 && (
            <ol className="ranking-list">
              {rest.map((f) => (
                <li key={f.id}>
                  <Link href={`/fighters/${f.id}`} className="ranking-row">
                    <span className="rank">{f.rank}</span>
                    <span className="ranking-who">
                      <span className="ranking-name">
                        {f.name}
                        {f.nickname && <span className="muted"> “{f.nickname}”</span>}
                      </span>
                      <span className="muted small">{f.gym ?? '소속 없음'}</span>
                    </span>
                    <span className="ranking-record">{recordText(f)}</span>
                    <span className="ranking-rating">{f.rating}</span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </>
  )
}
