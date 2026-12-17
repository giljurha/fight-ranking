import { MatchupBoardView } from '@/features/matchup-board'
import { isWeightClassCode } from '@/features/weight-class'

/** /matchups?weight=LIGHT — 붙여봐. 체급을 주소에 남겨서 공유·뒤로 가기가 되게 */
export default async function Page({ searchParams }: { searchParams: Promise<{ weight?: string }> }) {
  const { weight } = await searchParams
  return <MatchupBoardView weightClass={isWeightClassCode(weight) ? weight : 'LIGHT'} />
}
