'use client'

import { weightLimitText } from '../format'
import { useWeightClasses } from '../queries'
import type { WeightClassCode } from '../types'

interface Props {
  value: WeightClassCode
  onChange: (code: WeightClassCode) => void
}

export default function WeightClassTabs({ value, onChange }: Props) {
  const { data: weightClasses = [] } = useWeightClasses()

  return (
    <div className="tabs" role="tablist" aria-label="체급">
      {weightClasses.map((wc) => (
        <button
          key={wc.code}
          type="button"
          role="tab"
          aria-selected={wc.code === value}
          className={wc.code === value ? 'tab active' : 'tab'}
          onClick={() => onChange(wc.code)}
        >
          <span>{wc.label}</span>
          <small>{weightLimitText(wc)}</small>
        </button>
      ))}
    </div>
  )
}
