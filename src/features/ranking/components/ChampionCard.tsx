import Link from 'next/link'
import { recordText, type Fighter } from '@/features/fighter'

export default function ChampionCard({ fighter }: { fighter: Fighter }) {
  return (
    <Link href={`/fighters/${fighter.id}`} className="champion">
      <span className="champion-rank">1위</span>
      <span className="champion-name">{fighter.name}</span>
      {fighter.nickname && <span className="champion-nick">“{fighter.nickname}”</span>}
      <span className="champion-stats">
        <span>
          <b>{recordText(fighter)}</b>
          <small>전적</small>
        </span>
        <span>
          <b>{fighter.rating}</b>
          <small>레이팅</small>
        </span>
        <span>
          <b>{fighter.gym ?? '-'}</b>
          <small>소속</small>
        </span>
      </span>
    </Link>
  )
}
