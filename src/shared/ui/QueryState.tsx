/** 로딩·오류·빈 목록 표시 */

import type { ReactNode } from 'react'

export function Loading({ label = '불러오는 중…' }: { label?: string }) {
  return <p className="state">{label}</p>
}

export function ErrorMessage({ error }: { error: Error | null }) {
  return <p className="state state-error">{error?.message ?? '오류가 발생했습니다'}</p>
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="state">{children}</p>
}
