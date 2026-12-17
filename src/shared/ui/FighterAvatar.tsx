'use client'

import { useState } from 'react'
import { avatarOf } from '@/shared/lib/avatar'

/**
 * 선수 아바타 (웹용 렌더링만 담당). 색·글자 계산은 shared/lib/avatar.ts의 avatarOf에 있어서
 * React Native로 옮길 때는 이 파일만 View/Text/Image로 다시 쓰면 됨.
 * src가 있으면 사진, 없거나 불러오지 못하면 이니셜로 그림.
 */
export default function FighterAvatar({
  id,
  name,
  src,
  className,
}: {
  id: number
  name: string
  src?: string | null
  className?: string
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const classes = ['avatar', className].filter(Boolean).join(' ')

  if (src && src !== failedSrc) {
    return <img src={src} alt={name} className={classes} loading="lazy" onError={() => setFailedSrc(src)} />
  }

  const { initial, colors } = avatarOf({ id, name })
  return (
    <span
      className={classes}
      role="img"
      aria-label={name}
      style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
    >
      {initial}
    </span>
  )
}
