import { ChevronUp, ChevronDown } from 'lucide-react'
import { formatNumber, formatIndianCurrency, formatPercent, clamp } from '@/utils/format'

interface CurrencyInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  hint?: string
}

export function CurrencyInput({ label, value, onChange, min = 0, max = 100000000, hint }: CurrencyInputProps) {
  const display = formatIndianCurrency(value)

  const handleChange = (raw: string) => {
    const cleaned = raw.replace(/[₹,\s]/g, '')
    const num = parseFloat(cleaned)
    if (!Number.isFinite(num)) {
      onChange(0)
      return
    }
    onChange(clamp(num, min, max))
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <input
        type="text"
        inputMode="numeric"
        value={display}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
        aria-label={label}
      />
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

interface PercentInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

export function PercentInput({ label, value, onChange, min = 0, max = 100 }: PercentInputProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <input
        type="text"
        inputMode="decimal"
        value={formatPercent(value)}
        onChange={(e) => {
          const num = parseFloat(e.target.value.replace(/[%\s]/g, ''))
          onChange(clamp(Number.isFinite(num) ? num : 0, min, max))
        }}
        className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
        aria-label={label}
      />
    </div>
  )
}

interface NumberInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  suffix?: string
  prefix?: string
  decimals?: number
  /** When set, shows up/down spinner controls and steps by this amount */
  step?: number
  showSpinner?: boolean
}

export function NumberInput({
  label,
  value,
  onChange,
  min = 0,
  max = 999999,
  suffix,
  prefix,
  decimals = 0,
  step,
  showSpinner = false,
}: NumberInputProps) {
  const stepAmount = step ?? 1
  const useSpinner = showSpinner || step !== undefined

  const roundToStep = (n: number) => {
    const factor = Math.pow(10, decimals)
    return Math.round(n * factor) / factor
  }

  const bump = (direction: 1 | -1) => {
    onChange(clamp(roundToStep(value + direction * stepAmount), min, max))
  }

  const handleChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9.]/g, '')
    const num = parseFloat(cleaned)
    onChange(clamp(Number.isFinite(num) ? roundToStep(num) : 0, min, max))
  }

  if (!useSpinner) {
    const display = suffix ? `${formatNumber(value, decimals)} ${suffix}` : formatNumber(value, decimals)
    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
        <input
          type="text"
          inputMode="decimal"
          value={display}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          aria-label={label}
        />
      </div>
    )
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <div className="relative flex items-stretch rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all overflow-hidden">
        {prefix && (
          <span className="inline-flex items-center pl-3.5 text-sm text-slate-500 dark:text-slate-400 select-none">
            {prefix}
          </span>
        )}
        <input
          type="text"
          inputMode="decimal"
          value={formatNumber(value, decimals)}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp') {
              e.preventDefault()
              bump(1)
            } else if (e.key === 'ArrowDown') {
              e.preventDefault()
              bump(-1)
            }
          }}
          className="flex-1 min-w-0 py-2.5 px-3 bg-transparent text-sm outline-none"
          aria-label={label}
        />
        {suffix && (
          <span className="inline-flex items-center pr-2 text-sm text-slate-500 dark:text-slate-400 select-none">
            {suffix}
          </span>
        )}
        <div className="flex flex-col border-l border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => bump(1)}
            disabled={value >= max}
            className="flex-1 px-2.5 py-1 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label={`Increase ${label} by ${stepAmount}`}
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => bump(-1)}
            disabled={value <= min}
            className="flex-1 px-2.5 py-1 border-t border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label={`Decrease ${label} by ${stepAmount}`}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
