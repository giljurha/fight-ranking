'use client'

import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { fightKeys } from '@/shared/api/queryKeys'
import { recordFighterView } from './api'
import type { Fighter } from './types'

/**
 * 상세 페이지를 열면 조회수 +1. 같은 탭에서 새로고침하거나 다시 들어와도 한 번만 셈 (sessionStorage).
 * 올린 뒤 받은 값을 캐시에 바로 넣어 화면 숫자를 맞춤.
 * useEffect를 쓰므로 queries.ts(서버 컴포넌트도 index.ts로 가져감)와 분리해 둠
 */
export function useRecordFighterView(id: number) {
  const queryClient = useQueryClient()
  useEffect(() => {
    const key = `fight:viewed:${id}`
    if (sessionStorage.getItem(key)) return
    // 요청 전에 표시해 두어야 개발 모드에서 effect가 두 번 돌아도 한 번만 셈
    sessionStorage.setItem(key, '1')
    recordFighterView(id)
      .then(({ viewCount }) =>
        queryClient.setQueryData<Fighter>(fightKeys.fighter(id), (f) => (f ? { ...f, viewCount } : f)),
      )
      .catch(() => sessionStorage.removeItem(key))
  }, [id, queryClient])
}
