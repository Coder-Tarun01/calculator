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
  decimals?: number
}

export function NumberInput({ label, value, onChange, min = 0, max = 999999, suffix, decimals = 0 }: NumberInputProps) {
  const display = suffix ? `${formatNumber(value, decimals)} ${suffix}` : formatNumber(value, decimals)

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
      <input
        type="text"
        inputMode="decimal"
        value={display}
        onChange={(e) => {
          const num = parseFloat(e.target.value.replace(/[^0-9.]/g, ''))
          onChange(clamp(Number.isFinite(num) ? num : 0, min, max))
        }}
        className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
        aria-label={label}
      />
    </div>
  )
}
