import { ArchiveView, isPromotion } from '@/features/archive'

/** /?year=2025&promotion=ROAD_FC — 연도·단체를 주소에 남겨서 공유·뒤로 가기가 되게 */
export default async function Page({ searchParams }: { searchParams: Promise<{ year?: string; promotion?: string }> }) {
  const { year, promotion } = await searchParams
  const y = Number(year)
  return (
    <ArchiveView
      year={Number.isInteger(y) && y > 1990 ? y : null}
      promotion={isPromotion(promotion) ? promotion : null}
    />
  )
}
