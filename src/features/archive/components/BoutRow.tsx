import type { Bout, Corner } from '../types'
import { resultDetail, resultTag } from '../format'

function Fighter({ corner, role }: { corner: Corner; role: 'winner' | 'loser' | 'even' }) {
  return (
    <span className={`fighter fighter-${role}`}>
      <span className="fighter-name">{corner.name}</span>
      {corner.nickname && <span className="fighter-sub">{corner.nickname}</span>}
      {!corner.nickname && corner.nameEn && corner.nameEn !== corner.name && (
        <span className="fighter-sub">{corner.nameEn}</span>
      )}
    </span>
  )
}

/** 한 줄: 체급 | 승자 def. 패자 | 결과. 승패가 없으면 vs */
export default function BoutRow({ bout }: { bout: Bout }) {
  const decided = bout.outcome === 'A_WIN'
  const detail = resultDetail(bout)
  const methodClass = decided ? `chip-${bout.method ?? 'OTHER'}` : 'chip-none'

  return (
    <li className={`bout${bout.mainEvent ? ' bout-main' : ''}`}>
      <div className="bout-class">
        {bout.mainEvent && <span className="tag tag-main">메인</span>}
        {bout.titleFight && <span className="tag tag-title">타이틀전</span>}
        <span title={bout.label ?? undefined}>{bout.weightClass ?? bout.label ?? '체급 미기재'}</span>
      </div>
      <div className="bout-fighters">
        <Fighter corner={bout.a} role={decided ? 'winner' : 'even'} />
        <span className="bout-vs">{decided ? '승' : 'vs'}</span>
        <Fighter corner={bout.b} role={decided ? 'loser' : 'even'} />
      </div>
      <div className="bout-result">
        <span className={`chip ${methodClass}`}>{resultTag(bout)}</span>
        {detail && <span className="bout-detail">{detail}</span>}
      </div>
    </li>
  )
}
