import { useState, useMemo } from 'react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { NumberInput } from '@/components/SmartInput'
import { SliderInput } from '@/components/SliderInput'
import { PieChartCard } from '@/components/Charts'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculateBMI } from '@/utils/calculations'
import { useTrackCalculator } from '@/hooks'

const config = getCalculatorBySlug('bmi-calculator')!

const BMI_CATEGORIES = [
  { name: 'Underweight', value: 18.5, color: '#3b82f6' },
  { name: 'Normal', value: 6.5, color: '#22c55e' },
  { name: 'Overweight', value: 5, color: '#f59e0b' },
  { name: 'Obese', value: 10, color: '#ef4444' },
]

export default function BmiCalculator() {
  const [weight, setWeight] = useState(70)
  const [height, setHeight] = useState(175)

  const result = useMemo(() => calculateBMI(weight, height), [weight, height])

  const resultText = `BMI: ${result.bmi.toFixed(1)}\nCategory: ${result.category}\nWeight: ${weight} kg\nHeight: ${height} cm`

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    { weight: String(weight), height: String(height) },
    { bmi: result.bmi.toFixed(1), category: result.category },
    result.bmi > 0,
  )

  const reset = () => {
    setWeight(70)
    setHeight(175)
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
              label: 'Your BMI',
              value: result.bmi > 0 ? result.bmi.toFixed(1) : '—',
              highlight: true,
              sublabel: result.category,
            },
            { label: 'Category', value: result.category },
            { label: 'Weight', value: `${weight} kg` },
            { label: 'Height', value: `${height} cm` },
          ]}
        />
      }
      charts={<PieChartCard title="BMI Categories Reference" data={BMI_CATEGORIES} />}
    >
      <div className="space-y-6">
        <SliderInput label="Weight" value={weight} onChange={setWeight} min={30} max={200} unit="kg" />
        <SliderInput label="Height" value={height} onChange={setHeight} min={100} max={220} unit="cm" />
        <NumberInput label="Weight (manual)" value={weight} onChange={setWeight} min={30} max={200} suffix="kg" />
      </div>
    </CalculatorLayout>
  )
}
