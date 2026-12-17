import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import SiteNav from '@/shared/ui/SiteNav'
import Providers from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: '격투 랭킹',
  description: '체급별 랭킹, 선수 전적, 경기 일정',
  icons: { icon: '/favicon.svg' },
}

/** modal: app/@modal 슬롯. 선수 상세 팝업이 여기에 그려짐 */
export default function RootLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <SiteNav />
          <main className="page">{children}</main>
          {modal}
        </Providers>
      </body>
    </html>
  )
}
