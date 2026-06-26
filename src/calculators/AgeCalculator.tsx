import { useState, useMemo } from 'react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { InputField } from '@/components/InputField'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculateAge } from '@/utils/calculations'
import { useTrackCalculator } from '@/hooks'

const config = getCalculatorBySlug('age-calculator')!

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('1990-01-15')
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split('T')[0])

  const result = useMemo(() => {
    const birth = new Date(birthDate)
    const target = new Date(targetDate)
    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
      return null
    }
    return calculateAge(birth, target)
  }, [birthDate, targetDate])

  const resultText = result
    ? `Age: ${result.years} years, ${result.months} months, ${result.days} days\nTotal Days: ${result.totalDays}\nTotal Weeks: ${result.totalWeeks}`
    : ''

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    { birthDate, targetDate },
    result
      ? {
          age: `${result.years}y ${result.months}m ${result.days}d`,
          totalDays: String(result.totalDays),
        }
      : {},
    !!result,
  )

  const reset = () => {
    setBirthDate('1990-01-15')
    setTargetDate(new Date().toISOString().split('T')[0])
  }

  return (
    <CalculatorLayout
      meta={config}
      faqs={config.faqs}
      formula={config.formula}
      example={config.example}
      onReset={reset}
      resultText={resultText}
      shareParams={{ birth: birthDate, target: targetDate }}
      results={
        result ? (
          <ResultCard
            results={[
              {
                label: 'Your Age',
                value: `${result.years} years, ${result.months} months, ${result.days} days`,
                highlight: true,
              },
              { label: 'Total Months', value: String(result.totalMonths) },
              { label: 'Total Weeks', value: String(result.totalWeeks) },
              { label: 'Total Days', value: result.totalDays.toLocaleString('en-IN') },
            ]}
          />
        ) : (
          <ResultCard
            results={[{ label: 'Your Age', value: '—', highlight: true, sublabel: 'Enter valid dates' }]}
          />
        )
      }
    >
      <div className="space-y-5">
        <InputField label="Date of Birth" type="date" value={birthDate} onChange={setBirthDate} />
        <InputField label="Calculate Age On" type="date" value={targetDate} onChange={setTargetDate} />
      </div>
    </CalculatorLayout>
  )
}
