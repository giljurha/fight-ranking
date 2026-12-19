import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import SiteNav from '@/shared/ui/SiteNav'
import Providers from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: '한국 격투 기록',
  description: 'ROAD FC · 블랙컴뱃 · ZFN, 한국에서 열린 격투 대회와 경기 결과를 연도별로',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <SiteNav />
          <main className="page">{children}</main>
        </Providers>
      </body>
    </html>
  )
}
