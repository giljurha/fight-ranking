'use client'

import { useState } from 'react'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import { useBouts } from '../queries'
import type { BoutStatus } from '../types'
import BoutCard from './BoutCard'

const VIEWS: { status: BoutStatus; label: string; empty: string }[] = [
  { status: 'SCHEDULED', label: '다가오는 경기', empty: '잡힌 경기가 없습니다.' },
  { status: 'COMPLETED', label: '최근 결과', empty: '아직 끝난 경기가 없습니다.' },
]

export default function ScheduleView() {
  const [status, setStatus] = useState<BoutStatus>('SCHEDULED')
  const { data: bouts, isPending, error } = useBouts(status)
  const view = VIEWS.find((v) => v.status === status)!

  return (
    <>
      <div className="page-head">
        <h1>경기 일정</h1>
      </div>
      <div className="segmented" role="tablist">
        {VIEWS.map((v) => (
          <button
            key={v.status}
            type="button"
            role="tab"
            aria-selected={v.status === status}
            className={v.status === status ? 'active' : undefined}
            onClick={() => setStatus(v.status)}
          >
            {v.label}
          </button>
        ))}
      </div>
      {isPending ? (
        <Loading />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : bouts.length === 0 ? (
        <Empty>{view.empty}</Empty>
      ) : (
        <div className="bout-list">
          {bouts.map((b) => (
            <BoutCard key={b.id} bout={b} />
          ))}
        </div>
      )}
    </>
  )
}
