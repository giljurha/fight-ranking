'use client'

import { BoutCard, useBouts } from '@/features/bout'
import { Empty, ErrorMessage, Loading } from '@/shared/ui/QueryState'
import ResultForm from './ResultForm'

/** 결과 입력 대기 중인 경기 목록 */
export default function PendingBouts() {
  const { data: bouts, isPending, error } = useBouts('SCHEDULED')

  return (
    <section className="section">
      <h2>결과 입력 대기</h2>
      <p className="muted small">결과를 입력하면 두 선수의 레이팅과 전적이 바로 바뀌고, 되돌릴 수 없습니다.</p>
      {isPending ? (
        <Loading />
      ) : error ? (
        <ErrorMessage error={error} />
      ) : bouts.length === 0 ? (
        <Empty>예정된 경기가 없습니다.</Empty>
      ) : (
        <div className="bout-list">
          {bouts.map((b) => (
            <BoutCard key={b.id} bout={b}>
              <ResultForm bout={b} />
            </BoutCard>
          ))}
        </div>
      )}
    </section>
  )
}
