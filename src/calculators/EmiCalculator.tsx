import { useState, useMemo } from 'react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { CurrencyInput } from '@/components/SmartInput'
import { SliderInput } from '@/components/SliderInput'
import { PieChartCard } from '@/components/Charts'
import { InterestModeToggle } from '@/components/calculators/InterestModeToggle'
import { VaddiInterestPanel } from '@/components/calculators/VaddiInterestPanel'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculateEMI } from '@/utils/calculations'
import { formatIndianCurrency } from '@/utils/format'
import { useTrackCalculator } from '@/hooks'
import { useVaddiInterestMode } from '@/hooks/useVaddiInterestMode'

const config = getCalculatorBySlug('emi-calculator')!

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(1000000)
  const [rate, setRate] = useState(8.5)
  const [years, setYears] = useState(20)
  const [compare, setCompare] = useState(false)
  const [principalB, setPrincipalB] = useState(1500000)
  const [rateB, setRateB] = useState(9)
  const [yearsB, setYearsB] = useState(15)

  const durationMonths = Math.max(1, Math.round(years * 12))
  const {
    interestMode,
    setInterestMode,
    isVaddi,
    vaddiRupees,
    setVaddiRupees,
    vaddiPeriod,
    setVaddiPeriod,
    vaddiResultItems,
    vaddiChartData,
    vaddiResultText,
    resetVaddi,
  } = useVaddiInterestMode({ principal, durationMonths })

  const result = useMemo(() => calculateEMI(principal, rate, years), [principal, rate, years])
  const resultB = useMemo(() => calculateEMI(principalB, rateB, yearsB), [principalB, rateB, yearsB])

  const resultText = isVaddi
    ? vaddiResultText
    : `EMI: ${formatIndianCurrency(result.emi)}\nPrincipal: ${formatIndianCurrency(principal)}\nInterest: ${formatIndianCurrency(result.totalInterest)}\nTotal: ${formatIndianCurrency(result.totalPayment)}`

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    { principal: String(principal), rate: String(rate), years: String(years) },
    {
      emi: formatIndianCurrency(result.emi),
      interest: formatIndianCurrency(result.totalInterest),
      total: formatIndianCurrency(result.totalPayment),
    },
    result.emi > 0,
  )

  const reset = () => {
    setPrincipal(1000000)
    setRate(8.5)
    setYears(20)
    setCompare(false)
    resetVaddi()
  }

  const pieData = [
    { name: 'Principal', value: principal, color: '#2563eb' },
    { name: 'Interest', value: result.totalInterest, color: '#10b981' },
  ]

  return (
    <CalculatorLayout
      meta={config}
      content={config.content}
      faqs={config.faqs}
      formula={config.formula}
      example={config.example}
      onReset={reset}
      resultText={resultText}
      shareParams={{ p: String(principal), r: String(rate), y: String(years) }}
      results={
        <ResultCard
          title={isVaddi ? 'Vaddi Results' : 'Results'}
          results={
            isVaddi
              ? vaddiResultItems
              : [
                  { label: 'Monthly EMI', value: formatIndianCurrency(result.emi), highlight: true },
                  { label: 'Principal', value: formatIndianCurrency(principal) },
                  { label: 'Total Interest', value: formatIndianCurrency(result.totalInterest) },
                  { label: 'Total Payment', value: formatIndianCurrency(result.totalPayment) },
                ]
          }
        />
      }
      charts={
        isVaddi
          ? vaddiChartData
            ? <PieChartCard title="Vaddi Breakdown" data={vaddiChartData} />
            : undefined
          : <PieChartCard title="Payment Breakdown" data={pieData} />
      }
      compare={
        !isVaddi ? (
          <div className="card p-6 no-print">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Compare Loans</h3>
              <button
                type="button"
                onClick={() => setCompare(!compare)}
                className="text-sm text-blue-600 dark:text-blue-400 font-medium"
              >
                {compare ? 'Hide' : 'Enable Compare Mode'}
              </button>
            </div>
            {compare && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-sm font-medium text-blue-600">Loan A</p>
                  <CurrencyInput label="Amount" value={principal} onChange={setPrincipal} />
                  <SliderInput label="Rate" value={rate} onChange={setRate} min={1} max={20} step={0.1} format="percent" />
                  <SliderInput label="Tenure" value={years} onChange={setYears} min={1} max={30} unit="yrs" />
                  <p className="text-lg font-bold">{formatIndianCurrency(result.emi)}/mo</p>
                </div>
                <div className="space-y-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-sm font-medium text-emerald-600">Loan B</p>
                  <CurrencyInput label="Amount" value={principalB} onChange={setPrincipalB} />
                  <SliderInput label="Rate" value={rateB} onChange={setRateB} min={1} max={20} step={0.1} format="percent" />
                  <SliderInput label="Tenure" value={yearsB} onChange={setYearsB} min={1} max={30} unit="yrs" />
                  <p className="text-lg font-bold">{formatIndianCurrency(resultB.emi)}/mo</p>
                </div>
                <div className="md:col-span-2 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-center">
                  <p className="text-sm text-slate-500">Monthly difference</p>
                  <p className="text-xl font-bold">
                    {formatIndianCurrency(Math.abs(result.emi - resultB.emi))}
                    {result.emi < resultB.emi ? ' (Loan A saves)' : ' (Loan B saves)'}
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      <div className="space-y-6">
        <InterestModeToggle mode={interestMode} onChange={setInterestMode} />

        {isVaddi ? (
          <VaddiInterestPanel
            principal={principal}
            onPrincipalChange={setPrincipal}
            durationMonths={durationMonths}
            onDurationMonthsChange={(months) => setYears(Math.max(1 / 12, months / 12))}
            rupeesPerHundred={vaddiRupees}
            onRupeesPerHundredChange={setVaddiRupees}
            period={vaddiPeriod}
            onPeriodChange={setVaddiPeriod}
            principalLabel="Loan Amount"
          />
        ) : (
          <>
            <CurrencyInput label="Loan Amount" value={principal} onChange={setPrincipal} />
            <SliderInput label="Interest Rate" value={rate} onChange={setRate} min={1} max={20} step={0.1} format="percent" />
            <SliderInput label="Loan Tenure" value={years} onChange={setYears} min={1} max={30} unit="years" />
          </>
        )}
      </div>
    </CalculatorLayout>
  )
}
