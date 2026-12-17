'use client'

import Link from 'next/link'
import { useDeferredValue, useState } from 'react'
import { useWeightClasses, weightClassLabel, type WeightClassCode } from '@/features/weight-class'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { recordText } from '../format'
import { useFighters } from '../queries'
import FighterAvatar from '@/shared/ui/FighterAvatar'

export default function FighterList() {
  const [q, setQ] = useState('')
  const [weightClass, setWeightClass] = useState<WeightClassCode | ''>('')
  // 입력할 때마다 요청하지 않도록 한 박자 늦춤
  const query = useDeferredValue(q.trim())
  const { data: weightClasses = [] } = useWeightClasses()
  const { data: fighters, isPending, error } = useFighters(weightClass || undefined, query)

  return (
    <>
      <div className="filters">
        <input type="search" placeholder="이름으로 찾기" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={weightClass} onChange={(e) => setWeightClass(e.target.value as WeightClassCode | '')}>
          <option value="">전체 체급</option>
          {weightClasses.map((wc) => (
            <option key={wc.code} value={wc.code}>
              {wc.label}
            </option>
          ))}
        </select>
      </div>
      {isPending ? (
        <Loading />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : fighters.length === 0 ? (
        <Empty>찾는 선수가 없습니다.</Empty>
      ) : (
        <ul className="fighter-grid">
          {fighters.map((f) => (
            <li key={f.id}>
              <Link href={`/fighters/${f.id}`} className={f.active ? 'fighter-card' : 'fighter-card inactive'}>
                <span className="fighter-card-media">
                  <FighterAvatar id={f.id} name={f.name} src={f.imageUrl} className="fighter-card-avatar" />
                  <span className="pill">{weightClassLabel(f.weightClass, weightClasses)}</span>
                </span>
                <span className="fighter-card-body">
                  <span className="fighter-card-name">
                    {f.name}
                    {!f.active && <span className="muted small"> (휴면)</span>}
                  </span>
                  <span className="muted small fighter-card-gym">{f.gym ?? '소속 없음'}</span>
                  <span className="fighter-card-foot">
                    <span>{recordText(f)}</span>
                    <span className="muted">{f.rating}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
