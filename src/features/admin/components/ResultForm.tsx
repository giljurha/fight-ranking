'use client'

import { useState, type FormEvent } from 'react'
import {
  METHOD_LABELS,
  useCancelBout,
  useRecordBoutResult,
  type Bout,
  type BoutMethod,
  type BoutOutcome,
} from '@/features/bout'

const OUTCOMES: { value: BoutOutcome; label: string }[] = [
  { value: 'RED_WIN', label: '레드 승' },
  { value: 'BLUE_WIN', label: '블루 승' },
  { value: 'DRAW', label: '무승부' },
]

/** 결과 입력 / 경기 취소 */
export default function ResultForm({ bout }: { bout: Bout }) {
  const record = useRecordBoutResult()
  const cancel = useCancelBout()
  const [outcome, setOutcome] = useState<BoutOutcome>('RED_WIN')
  const [method, setMethod] = useState<BoutMethod>('DECISION')
  const [endRound, setEndRound] = useState('3')
  const [confirmCancel, setConfirmCancel] = useState(false)
  const finishDraw = outcome === 'DRAW' && (method === 'KO_TKO' || method === 'SUBMISSION')

  function submit(e: FormEvent) {
    e.preventDefault()
    record.mutate({ boutId: bout.id, input: { outcome, method, endRound: endRound ? Number(endRound) : null } })
  }

  return (
    <form className="result-form" onSubmit={submit}>
      <select value={outcome} onChange={(e) => setOutcome(e.target.value as BoutOutcome)} aria-label="승패">
        {OUTCOMES.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <select value={method} onChange={(e) => setMethod(e.target.value as BoutMethod)} aria-label="결정 방식">
        {(Object.keys(METHOD_LABELS) as BoutMethod[]).map((m) => (
          <option key={m} value={m}>
            {METHOD_LABELS[m]}
          </option>
        ))}
      </select>
      <input
        type="number"
        min={1}
        max={12}
        value={endRound}
        onChange={(e) => setEndRound(e.target.value)}
        aria-label="끝난 라운드"
        className="round-input"
      />
      <span className="muted small">R</span>
      <button type="submit" className="primary" disabled={record.isPending || finishDraw}>
        결과 입력
      </button>
      {confirmCancel ? (
        <>
          <button type="button" className="danger" disabled={cancel.isPending} onClick={() => cancel.mutate(bout.id)}>
            정말 취소
          </button>
          <button type="button" onClick={() => setConfirmCancel(false)}>
            아니오
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setConfirmCancel(true)}>
          경기 취소
        </button>
      )}
      {finishDraw && <p className="form-error">KO/TKO·서브미션은 무승부가 될 수 없습니다</p>}
      {(record.error || cancel.error) && <p className="form-error">{(record.error ?? cancel.error)!.message}</p>}
    </form>
  )
}
