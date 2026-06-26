import { formatNumber, formatIndianCurrency, formatPercent } from '@/utils/format'

interface SliderInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step?: number
  format?: 'number' | 'currency' | 'percent'
  unit?: string
}

export function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format = 'number',
  unit,
}: SliderInputProps) {
  const formatValue = (v: number) => {
    if (format === 'currency') return formatIndianCurrency(v)
    if (format === 'percent') return formatPercent(v)
    return unit ? `${formatNumber(v)} ${unit}` : formatNumber(v)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
        <input
          type="text"
          inputMode="decimal"
          value={formatValue(value)}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/[₹%,\s]/g, '')
            const num = parseFloat(cleaned)
            if (Number.isFinite(num)) onChange(Math.min(max, Math.max(min, num)))
          }}
          className="w-28 py-1.5 px-2.5 text-right text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          aria-label={`${label} value`}
        />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 accent-blue-600 cursor-pointer"
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
      <div className="flex justify-between text-xs text-slate-400">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  )
}
