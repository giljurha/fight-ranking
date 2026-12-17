'use client'

import { useState, type FormEvent } from 'react'
import { useCreateFighter } from '@/features/fighter'
import { useWeightClasses, type WeightClassCode } from '@/features/weight-class'
import { emptyToNull } from '@/shared/lib/format'
import Feedback from './Feedback'

/** 선수 등록 */
export default function FighterForm() {
  const { data: weightClasses = [] } = useWeightClasses()
  const create = useCreateFighter()
  const [done, setDone] = useState<string | null>(null)
  const [form, setForm] = useState({
    name: '',
    nickname: '',
    gym: '',
    weightClass: 'LIGHT' as WeightClassCode,
    heightCm: '',
    birthDate: '',
    bio: '',
    imageUrl: '',
  })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  function submit(e: FormEvent) {
    e.preventDefault()
    setDone(null)
    create.mutate(
      {
        name: form.name.trim(),
        nickname: emptyToNull(form.nickname),
        gym: emptyToNull(form.gym),
        weightClass: form.weightClass,
        heightCm: form.heightCm ? Number(form.heightCm) : null,
        birthDate: form.birthDate || null,
        bio: emptyToNull(form.bio),
        imageUrl: emptyToNull(form.imageUrl),
      },
      {
        onSuccess: (f) => {
          setDone(`${f.name} 선수를 등록했습니다`)
          setForm((prev) => ({ ...prev, name: '', nickname: '', heightCm: '', birthDate: '', bio: '', imageUrl: '' }))
        },
      },
    )
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>선수 등록</h2>
      <div className="form-row">
        <label>
          이름 *
          <input value={form.name} onChange={set('name')} maxLength={50} required />
        </label>
        <label>
          별명
          <input value={form.nickname} onChange={set('nickname')} maxLength={50} />
        </label>
      </div>
      <div className="form-row">
        <label>
          체급 *
          <select value={form.weightClass} onChange={set('weightClass')}>
            {weightClasses.map((wc) => (
              <option key={wc.code} value={wc.code}>
                {wc.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          소속 체육관
          <input value={form.gym} onChange={set('gym')} maxLength={50} />
        </label>
      </div>
      <div className="form-row">
        <label>
          키 (cm)
          <input type="number" min={100} max={250} value={form.heightCm} onChange={set('heightCm')} />
        </label>
        <label>
          생년월일
          <input type="date" value={form.birthDate} onChange={set('birthDate')} />
        </label>
      </div>
      <label>
        소개
        <textarea rows={2} value={form.bio} onChange={set('bio')} maxLength={1000} />
      </label>
      <label>
        이미지 주소
        <input
          value={form.imageUrl}
          onChange={set('imageUrl')}
          maxLength={500}
          placeholder="https://… 또는 /fighters/1.webp (비우면 이니셜 아바타)"
          pattern="\s*(https?://|/).*"
          title="http(s):// 또는 / 로 시작해야 합니다"
        />
      </label>
      <Feedback error={create.error} done={done} />
      <button type="submit" className="primary" disabled={create.isPending || !form.name.trim()}>
        {create.isPending ? '등록 중…' : '등록'}
      </button>
    </form>
  )
}
