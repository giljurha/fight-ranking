'use client'

import { useRouter } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'

/**
 * 라우트로 여는 팝업 (app/@modal). 닫으면 브라우저 뒤로 가기와 같아서
 * 주소가 팝업 열기 전으로 돌아가고, 앞으로 가기로 다시 열림.
 * 바깥 클릭·Esc·닫기 버튼으로 닫음
 */
export default function Modal({ children, label }: { children: ReactNode; label: string }) {
  const router = useRouter()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && router.back()
    document.addEventListener('keydown', onKey)
    // 팝업 뒤의 목록이 같이 스크롤되지 않도록
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [router])

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && router.back()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={label}>
        <button type="button" className="modal-close" aria-label="닫기" onClick={() => router.back()}>
          ×
        </button>
        {children}
      </div>
    </div>
  )
}
