import { useState, useMemo } from 'react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { CurrencyInput } from '@/components/SmartInput'
import { SliderInput } from '@/components/SliderInput'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculateGST } from '@/utils/calculations'
import { formatIndianCurrency } from '@/utils/format'
import { useTrackCalculator } from '@/hooks'

const config = getCalculatorBySlug('gst-calculator')!
const GST_RATES = [0, 5, 12, 18, 28]

export default function GstCalculator() {
  const [amount, setAmount] = useState(10000)
  const [rate, setRate] = useState(18)
  const [isInclusive, setIsInclusive] = useState(false)

  const result = useMemo(() => calculateGST(amount, rate, isInclusive), [amount, rate, isInclusive])

  const resultText = `Base: ${formatIndianCurrency(result.base)}\nGST: ${formatIndianCurrency(result.gst)}\nTotal: ${formatIndianCurrency(result.total)}`

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    { amount: String(amount), rate: String(rate), inclusive: String(isInclusive) },
    {
      base: formatIndianCurrency(result.base),
      gst: formatIndianCurrency(result.gst),
      total: formatIndianCurrency(result.total),
    },
    amount > 0,
  )

  const reset = () => {
    setAmount(10000)
    setRate(18)
    setIsInclusive(false)
  }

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
            { label: 'Total Amount', value: formatIndianCurrency(result.total), highlight: true },
            { label: 'Base Amount', value: formatIndianCurrency(result.base) },
            { label: 'GST Amount', value: formatIndianCurrency(result.gst) },
            { label: 'GST Rate', value: `${rate}%` },
          ]}
        />
      }
    >
      <div className="space-y-6">
        <CurrencyInput label="Amount" value={amount} onChange={setAmount} />
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">GST Rate</label>
          <div className="flex flex-wrap gap-2">
            {GST_RATES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  rate === r
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>
        <SliderInput label="Custom Rate" value={rate} onChange={setRate} min={0} max={28} format="percent" />
        <div className="flex gap-2">
          {[
            { label: 'GST Exclusive', value: false },
            { label: 'GST Inclusive', value: true },
          ].map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => setIsInclusive(opt.value)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isInclusive === opt.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </CalculatorLayout>
  )
}
