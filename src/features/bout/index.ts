/** 경기: 다른 기능은 이 파일을 통해서만 가져다 씀 */

export type {
  Bout,
  BoutCorner,
  BoutMethod,
  BoutOutcome,
  BoutResultInput,
  BoutStatus,
  CreateBoutInput,
} from './types'
export { useBouts, useCancelBout, useCreateBout, useFighterBouts, useRecordBoutResult } from './queries'
export { METHOD_LABELS, RESULT_LABELS, finishText, resultFor } from './format'
export type { PerspectiveResult } from './format'
export { default as BoutCard } from './components/BoutCard'
export { default as ScheduleView } from './components/ScheduleView'
