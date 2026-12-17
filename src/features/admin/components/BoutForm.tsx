'use client'

import { useState, type FormEvent } from 'react'
import { useCreateBout } from '@/features/bout'
import { useFighters } from '@/features/fighter'
import { useWeightClasses, weightClassLabel, type WeightClassCode } from '@/features/weight-class'
import { emptyToNull } from '@/shared/lib/format'
import Feedback from './Feedback'

/** 경기 잡기 */
export default function BoutForm() {
  const { data: weightClasses = [] } = useWeightClasses()
  const [weightClass, setWeightClass] = useState<WeightClassCode>('LIGHT')
  const { data: fighters = [] } = useFighters(weightClass)
  const create = useCreateBout()
  const [done, setDone] = useState<string | null>(null)
  const [form, setForm] = useState({ red: '', blue: '', scheduledAt: '', eventName: '', location: '' })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))
  const active = fighters.filter((f) => f.active)

  function submit(e: FormEvent) {
    e.preventDefault()
    setDone(null)
    create.mutate(
      {
        redFighterId: Number(form.red),
        blueFighterId: Number(form.blue),
        weightClass,
        // datetime-local 값은 브라우저 시간대 기준이므로 Date로 바꿔서 UTC로 보냄
        scheduledAt: new Date(form.scheduledAt).toISOString(),
        eventName: emptyToNull(form.eventName),
        location: emptyToNull(form.location),
      },
      {
        onSuccess: (b) => {
          setDone(`${b.red.name} vs ${b.blue.name} 경기를 잡았습니다`)
          setForm((prev) => ({ ...prev, red: '', blue: '' }))
        },
      },
    )
  }

  const canSubmit = form.red && form.blue && form.red !== form.blue && form.scheduledAt && !create.isPending

  return (
    <form className="card form" onSubmit={submit}>
      <h2>경기 잡기</h2>
      <label>
        체급
        <select
          value={weightClass}
          onChange={(e) => {
            setWeightClass(e.target.value as WeightClassCode)
            setForm((f) => ({ ...f, red: '', blue: '' }))
          }}
        >
          {weightClasses.map((wc) => (
            <option key={wc.code} value={wc.code}>
              {wc.label}
            </option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label className="label-red">
          레드 코너 *
          <select value={form.red} onChange={set('red')} required>
            <option value="">선택</option>
            {active.map((f) => (
              <option key={f.id} value={f.id} disabled={String(f.id) === form.blue}>
                {f.name} ({f.rating})
              </option>
            ))}
          </select>
        </label>
        <label className="label-blue">
          블루 코너 *
          <select value={form.blue} onChange={set('blue')} required>
            <option value="">선택</option>
            {active.map((f) => (
              <option key={f.id} value={f.id} disabled={String(f.id) === form.red}>
                {f.name} ({f.rating})
              </option>
            ))}
          </select>
        </label>
      </div>
      {active.length < 2 && (
        <p className="muted small">{weightClassLabel(weightClass, weightClasses)}에 선수가 2명 이상 있어야 합니다.</p>
      )}
      <label>
        일시 *
        <input type="datetime-local" value={form.scheduledAt} onChange={set('scheduledAt')} required />
      </label>
      <div className="form-row">
        <label>
          대회 이름
          <input value={form.eventName} onChange={set('eventName')} maxLength={100} />
        </label>
        <label>
          장소
          <input value={form.location} onChange={set('location')} maxLength={100} />
        </label>
      </div>
      <Feedback error={create.error} done={done} />
      <button type="submit" className="primary" disabled={!canSubmit}>
        {create.isPending ? '저장 중…' : '경기 잡기'}
      </button>
    </form>
  )
}
