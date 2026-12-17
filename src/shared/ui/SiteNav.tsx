'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/matchups', label: '붙여봐' },
  { href: '/fighters', label: '선수' },
  { href: '/schedule', label: '경기 일정' },
  { href: '/', label: '랭킹' },
  { href: '/admin', label: '관리' },
]

export default function SiteNav() {
  const pathname = usePathname()
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/fighters" className="brand">
          <span className="brand-mark" aria-hidden />
          격투 랭킹
        </Link>
        <nav className="site-nav">
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className={isActive(href) ? 'active' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
