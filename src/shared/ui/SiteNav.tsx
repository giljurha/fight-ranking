import Link from 'next/link'

export default function SiteNav() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden />
          한국 격투 기록
        </Link>
        <span className="site-tagline">ROAD FC · 블랙컴뱃 · ZFN</span>
      </div>
    </header>
  )
}
