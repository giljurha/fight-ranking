/** 한국 격투 기록 백엔드 (backend fight_ranking) 공통 설정. 조회 전용 */

import axios from 'axios'

// NEXT_PUBLIC_ 값은 빌드 시점에 문자열로 치환되므로 process.env.XXX 형태로 직접 써야 함
export const FIGHT_API_URL = process.env.NEXT_PUBLIC_FIGHT_API_URL ?? 'http://localhost:8086'

export const client = axios.create({ baseURL: `${FIGHT_API_URL}/api`, timeout: 10_000 })

interface ErrorResponse {
  message?: string
}

/** axios 오류를 화면에 보여줄 메시지로 바꿈 */
export function toApiError(e: unknown): Error {
  if (axios.isAxiosError<ErrorResponse>(e)) {
    if (e.response?.data?.message) return new Error(e.response.data.message)
    if (e.response) return new Error(`서버 오류 (HTTP ${e.response.status})`)
    return new Error('서버에 연결할 수 없습니다 (백엔드가 실행 중인지 확인)')
  }
  return e instanceof Error ? e : new Error(String(e))
}

/** 오류 메시지를 정리해서 다시 던짐. 요청 취소는 React Query가 처리하도록 그대로 */
export async function request<T>(run: () => Promise<{ data: T }>): Promise<T> {
  try {
    return (await run()).data
  } catch (e) {
    if (axios.isCancel(e)) throw e
    throw toApiError(e)
  }
}
