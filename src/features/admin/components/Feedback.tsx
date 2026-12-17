/** 관리 폼 아래에 붙는 성공·실패 메시지 */
export default function Feedback({ error, done }: { error: Error | null; done: string | null }) {
  if (error) return <p className="form-error">{error.message}</p>
  if (done) return <p className="form-ok">{done}</p>
  return null
}
