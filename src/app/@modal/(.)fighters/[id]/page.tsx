import { notFound } from 'next/navigation'
import { FighterProfile } from '@/features/fighter'
import Modal from '@/shared/ui/Modal'

/**
 * 사이트 안에서 /fighters/{id} 링크를 누르면 페이지 이동 대신 이 팝업이 뜸.
 * 주소를 직접 열거나 새로고침하면 app/fighters/[id]/page.tsx 전체 페이지가 나옴
 */
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isInteger(id) || id <= 0) notFound()
  return (
    <Modal label="선수 정보">
      <FighterProfile id={id} />
    </Modal>
  )
}
