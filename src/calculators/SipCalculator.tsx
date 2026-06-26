import { useState, useMemo } from 'react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { CurrencyInput } from '@/components/SmartInput'
import { SliderInput } from '@/components/SliderInput'
import { LineChartCard } from '@/components/Charts'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculateSIP } from '@/utils/calculations'
import { formatIndianCurrency } from '@/utils/format'
import { useTrackCalculator } from '@/hooks'

const config = getCalculatorBySlug('sip-calculator')!

export default function SipCalculator() {
  const [monthly, setMonthly] = useState(10000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)

  const result = useMemo(() => calculateSIP(monthly, rate, years), [monthly, rate, years])

  const resultText = `Invested: ${formatIndianCurrency(result.invested)}\nReturns: ${formatIndianCurrency(result.returns)}\nTotal: ${formatIndianCurrency(result.total)}`

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    { monthly: String(monthly), rate: String(rate), years: String(years) },
    {
      invested: formatIndianCurrency(result.invested),
      returns: formatIndianCurrency(result.returns),
      total: formatIndianCurrency(result.total),
    },
    result.total > 0,
  )

  const chartData = result.growth.map((g) => ({
    name: `Yr ${g.year}`,
    invested: g.invested,
    value: g.value,
  }))

  const reset = () => {
    setMonthly(10000)
    setRate(12)
    setYears(10)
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
            { label: 'Estimated Returns', value: formatIndianCurrency(result.total), highlight: true },
            { label: 'Total Invested', value: formatIndianCurrency(result.invested) },
            { label: 'Wealth Gained', value: formatIndianCurrency(result.returns) },
            {
              label: 'Return Multiple',
              value: result.invested > 0 ? `${(result.total / result.invested).toFixed(2)}x` : '—',
            },
          ]}
        />
      }
      charts={
        <LineChartCard
          title="Investment Growth"
          data={chartData}
          lines={[
            { key: 'invested', color: '#2563eb', name: 'Invested' },
            { key: 'value', color: '#10b981', name: 'Total Value' },
          ]}
        />
      }
    >
      <div className="space-y-6">
        <CurrencyInput label="Monthly Investment" value={monthly} onChange={setMonthly} />
        <SliderInput label="Expected Return" value={rate} onChange={setRate} min={1} max={30} step={0.5} format="percent" />
        <SliderInput label="Investment Period" value={years} onChange={setYears} min={1} max={40} unit="years" />
      </div>
    </CalculatorLayout>
  )
}
