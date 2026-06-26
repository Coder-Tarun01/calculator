import { useState, useMemo } from 'react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { NumberInput, PercentInput } from '@/components/SmartInput'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculatePercentage } from '@/utils/calculations'
import { formatNumber } from '@/utils/format'
import { useTrackCalculator } from '@/hooks'

const config = getCalculatorBySlug('percentage-calculator')!

type Mode = 'of' | 'change' | 'find'

const MODES: { value: Mode; label: string }[] = [
  { value: 'of', label: 'X% of Y' },
  { value: 'change', label: 'Increase by %' },
  { value: 'find', label: 'X is what % of Y' },
]

export default function PercentageCalculator() {
  const [value, setValue] = useState(500)
  const [percent, setPercent] = useState(15)
  const [mode, setMode] = useState<Mode>('of')

  const result = useMemo(() => calculatePercentage(value, percent, mode), [value, percent, mode])

  const resultText = `Result: ${formatNumber(result.result, 2)}\n${result.formula}`

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    { value: String(value), percent: String(percent), mode },
    { result: formatNumber(result.result, 2) },
    value > 0 || percent > 0,
  )

  const reset = () => {
    setValue(500)
    setPercent(15)
    setMode('of')
  }

  const resultLabel =
    mode === 'of' ? `${percent}% of ${value}` : mode === 'change' ? `After ${percent}% increase` : `${value} as % of ${percent}`

  return (
    <CalculatorLayout
      meta={config}
      faqs={config.faqs}
      formula={config.formula}
      example={config.example}
      onReset={reset}
      resultText={resultText}
      results={
        <ResultCard
          results={[
            { label: resultLabel, value: formatNumber(result.result, 2), highlight: true },
            { label: 'Formula', value: result.formula },
          ]}
        />
      }
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Calculation Type</label>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setMode(m.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  mode === m.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <NumberInput
          label={mode === 'find' ? 'Value (X)' : 'Number'}
          value={value}
          onChange={setValue}
          decimals={2}
        />
        <PercentInput
          label={mode === 'find' ? 'Total (Y)' : 'Percentage'}
          value={percent}
          onChange={setPercent}
          max={mode === 'find' ? 999999 : 1000}
        />
      </div>
    </CalculatorLayout>
  )
}
