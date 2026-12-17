'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { VoteTallies } from '@/features/vote'
import { getAdminToken, setAdminToken } from '@/shared/api/client'
import { checkAdminToken } from '../api'
import BoutForm from './BoutForm'
import FighterForm from './FighterForm'
import PendingBouts from './PendingBouts'

/** 관리자 토큰을 확인한 뒤에만 입력 화면을 보여줌 (서버도 토큰을 다시 검사함) */
export default function AdminView() {
  const [verified, setVerified] = useState<boolean | null>(null)
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)

  // sessionStorage는 브라우저에만 있으므로 화면이 뜬 뒤에 확인
  useEffect(() => {
    const saved = getAdminToken()
    const check = saved
      ? checkAdminToken(saved).then(
          () => true,
          () => {
            setAdminToken(null)
            return false
          },
        )
      : Promise.resolve(false)
    void check.then(setVerified)
  }, [])

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await checkAdminToken(input.trim())
      setAdminToken(input.trim())
      setVerified(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  if (verified === null) return <p className="state">확인 중…</p>

  if (!verified) {
    return (
      <>
        <div className="page-head">
          <h1>관리</h1>
          <p className="muted">선수 등록, 경기 일정, 결과 입력은 관리자 토큰이 필요합니다.</p>
        </div>
        <form className="card form narrow" onSubmit={submit}>
          <label>
            관리자 토큰
            <input type="password" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="primary" disabled={!input.trim()}>
            확인
          </button>
        </form>
      </>
    )
  }

  return (
    <>
      <div className="page-head row">
        <h1>관리</h1>
        <button
          type="button"
          onClick={() => {
            setAdminToken(null)
            setVerified(false)
          }}
        >
          잠그기
        </button>
      </div>
      <div className="admin-grid">
        <FighterForm />
        <BoutForm />
      </div>
      <VoteTallies />
      <PendingBouts />
    </>
  )
}
