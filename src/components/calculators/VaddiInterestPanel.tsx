import { CurrencyInput, NumberInput } from '@/components/SmartInput'
import { SliderInput } from '@/components/SliderInput'
import type { VaddiPeriod, VaddiResult } from '@/utils/vaddi-calculations'
import { formatIndianCurrency, formatPercent } from '@/utils/format'
import type { ResultItem, ChartDataPoint } from '@/types'

interface VaddiInterestPanelProps {
  principal: number
  onPrincipalChange: (value: number) => void
  durationMonths: number
  onDurationMonthsChange: (months: number) => void
  rupeesPerHundred: number
  onRupeesPerHundredChange: (value: number) => void
  period: VaddiPeriod
  onPeriodChange: (period: VaddiPeriod) => void
  principalLabel?: string
}

export function VaddiInterestPanel({
  principal,
  onPrincipalChange,
  durationMonths,
  onDurationMonthsChange,
  rupeesPerHundred,
  onRupeesPerHundredChange,
  period,
  onPeriodChange,
  principalLabel = 'Principal Amount',
}: VaddiInterestPanelProps) {
  const years = Math.max(1 / 12, durationMonths / 12)

  return (
    <div className="space-y-5">
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        Local Vaddi quotes interest as rupees per ₹100 of principal (often monthly). This is separate from
        bank % p.a. EMI math — switch back to “% per annum” for standard loan EMI.
      </p>

      <CurrencyInput label={principalLabel} value={principal} onChange={onPrincipalChange} />

      <NumberInput
        label={period === 'month' ? 'Vaddi (₹ per ₹100 / month)' : 'Vaddi (₹ per ₹100 / year)'}
        value={rupeesPerHundred}
        onChange={onRupeesPerHundredChange}
        min={0}
        max={100}
        decimals={2}
        step={0.5}
        showSpinner
        prefix="₹"
      />

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Vaddi period
        </label>
        <select
          value={period}
          onChange={(e) => onPeriodChange(e.target.value as VaddiPeriod)}
          className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
        >
          <option value="month">Per month (common local quote)</option>
          <option value="year">Per year</option>
        </select>
      </div>

      <SliderInput
        label="Tenure"
        value={Math.max(1 / 12, Math.round(years * 12) / 12)}
        onChange={(y) => onDurationMonthsChange(Math.max(1, Math.round(y * 12)))}
        min={1 / 12}
        max={30}
        step={1 / 12}
        format="number"
        unit="years"
      />
    </div>
  )
}

export function buildVaddiResultItems(_principal: number, result: VaddiResult): ResultItem[] {
  return [
    {
      label: 'Monthly Interest',
      value: formatIndianCurrency(result.monthlyInterest),
      highlight: true,
    },
    { label: 'Total Interest', value: formatIndianCurrency(result.totalInterest) },
    { label: 'Total Payable', value: formatIndianCurrency(result.totalPayable) },
    {
      label: '≈ Equivalent % p.a.',
      value: formatPercent(result.equivalentAnnualPercent),
      sublabel: 'For comparison with bank rates only',
    },
  ]
}

export function buildVaddiChartData(principal: number, result: VaddiResult): ChartDataPoint[] | undefined {
  if (result.totalInterest <= 0) return undefined
  return [
    { name: 'Principal', value: Math.round(principal), color: '#2563eb' },
    { name: 'Vaddi Interest', value: Math.round(result.totalInterest), color: '#10b981' },
  ]
}

export function buildVaddiResultText(result: VaddiResult): string {
  return `Vaddi monthly interest: ${formatIndianCurrency(result.monthlyInterest)}\nTotal interest: ${formatIndianCurrency(result.totalInterest)}\nTotal payable: ${formatIndianCurrency(result.totalPayable)}\n≈ ${formatPercent(result.equivalentAnnualPercent)} p.a.`
}
