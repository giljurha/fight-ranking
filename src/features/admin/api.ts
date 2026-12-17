import { ADMIN_TOKEN_HEADER, client, request } from '@/shared/api/client'

/** 토큰이 맞으면 성공, 틀리면 오류 */
export function checkAdminToken(token: string) {
  return request(() => client.get<{ ok: boolean }>('/admin/check', { headers: { [ADMIN_TOKEN_HEADER]: token } }))
}
