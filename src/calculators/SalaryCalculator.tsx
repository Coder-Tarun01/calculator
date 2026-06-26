import { useState, useMemo } from 'react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { CurrencyInput } from '@/components/SmartInput'
import { SliderInput } from '@/components/SliderInput'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculateSalary } from '@/utils/calculations'
import { formatIndianCurrency } from '@/utils/format'
import { useTrackCalculator } from '@/hooks'

const config = getCalculatorBySlug('salary-calculator')!

export default function SalaryCalculator() {
  const [ctc, setCtc] = useState(1200000)
  const [basicPercent, setBasicPercent] = useState(40)
  const [hraPercent, setHraPercent] = useState(50)

  const result = useMemo(
    () => calculateSalary(ctc, basicPercent, hraPercent),
    [ctc, basicPercent, hraPercent],
  )

  const resultText = `Monthly In-Hand: ${formatIndianCurrency(result.netMonthly)}\nAnnual In-Hand: ${formatIndianCurrency(result.netAnnual)}\nPF: ${formatIndianCurrency(result.pf)}/mo`

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    { ctc: String(ctc), basic: String(basicPercent), hra: String(hraPercent) },
    {
      netMonthly: formatIndianCurrency(result.netMonthly),
      netAnnual: formatIndianCurrency(result.netAnnual),
    },
    ctc > 0,
  )

  const reset = () => {
    setCtc(1200000)
    setBasicPercent(40)
    setHraPercent(50)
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
            {
              label: 'Monthly In-Hand',
              value: formatIndianCurrency(result.netMonthly),
              highlight: true,
            },
            { label: 'Annual In-Hand', value: formatIndianCurrency(result.netAnnual) },
            { label: 'Monthly Basic', value: formatIndianCurrency(result.basic / 12) },
            { label: 'Monthly HRA', value: formatIndianCurrency(result.hra / 12) },
            { label: 'PF (Employee)', value: formatIndianCurrency(result.pf) },
            { label: 'Prof. Tax', value: formatIndianCurrency(result.professionalTax) },
          ]}
        />
      }
    >
      <div className="space-y-6">
        <CurrencyInput label="Annual CTC" value={ctc} onChange={setCtc} />
        <SliderInput label="Basic Salary %" value={basicPercent} onChange={setBasicPercent} min={30} max={60} format="percent" />
        <SliderInput label="HRA % of Basic" value={hraPercent} onChange={setHraPercent} min={20} max={60} format="percent" />
      </div>
    </CalculatorLayout>
  )
}
