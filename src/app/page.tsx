import { RankingView } from '@/features/ranking'
import { isWeightClassCode } from '@/features/weight-class'

/** /?weight=LIGHT — 체급을 주소에 남겨서 공유·뒤로 가기가 되게 */
export default async function Page({ searchParams }: { searchParams: Promise<{ weight?: string }> }) {
  const { weight } = await searchParams
  return <RankingView weightClass={isWeightClassCode(weight) ? weight : 'LIGHT'} />
}
