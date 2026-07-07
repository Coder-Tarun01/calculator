import { useState, useMemo, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { CurrencyInput, NumberInput, PercentInput } from '@/components/SmartInput'
import { SliderInput } from '@/components/SliderInput'
import { InputField } from '@/components/InputField'
import { PieChartCard } from '@/components/Charts'
import { getGenericConfigBySlug } from '@/data/generic-configs'
import { getCalculatorBySlug } from '@/data/calculators'
import { buildContent, padFaqs, toLegacyExample } from '@/data/content-helpers'
import { applySeoBundle, getSeoBundle } from '@/data/calculator-seo'
import { runCompute } from '@/utils/calculator-engine'
import { useTrackCalculator } from '@/hooks'
import type { CalculatorField, CalculatorMeta } from '@/types'
import { Navigate } from 'react-router-dom'

function FieldRenderer({
  field,
  value,
  onChange,
}: {
  field: CalculatorField
  value: number | string
  onChange: (v: number | string) => void
}) {
  switch (field.type) {
    case 'currency':
      return (
        <CurrencyInput
          label={field.label}
          value={typeof value === 'number' ? value : 0}
          onChange={(v) => onChange(v)}
        />
      )
    case 'percent':
      return (
        <PercentInput
          label={field.label}
          value={typeof value === 'number' ? value : 0}
          onChange={(v) => onChange(v)}
          min={field.min}
          max={field.max}
        />
      )
    case 'slider':
    case 'years':
      return (
        <SliderInput
          label={field.label}
          value={typeof value === 'number' ? value : 0}
          onChange={(v) => onChange(v)}
          min={field.min ?? 0}
          max={field.max ?? 100}
          step={field.step ?? 1}
          format={field.type === 'years' ? 'number' : field.unit === '₹' ? 'currency' : 'number'}
          unit={field.unit}
        />
      )
    case 'number':
      return (
        <NumberInput
          label={field.label}
          value={typeof value === 'number' ? value : 0}
          onChange={(v) => onChange(v)}
          min={field.min}
          max={field.max}
          suffix={field.unit}
        />
      )
    case 'date':
      return (
        <InputField
          label={field.label}
          type="date"
          value={String(value)}
          onChange={(v) => onChange(v)}
          hint={field.hint}
        />
      )
    case 'select':
      return (
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{field.label}</label>
          <select
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
            className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          >
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      )
    default:
      return (
        <NumberInput
          label={field.label}
          value={typeof value === 'number' ? value : 0}
          onChange={(v) => onChange(v)}
          min={field.min}
          max={field.max}
          suffix={field.unit}
        />
      )
  }
}

export default function GenericCalculator() {
  const { pathname } = useLocation()
  const slug = pathname.replace(/^\//, '')
  const config = getGenericConfigBySlug(slug)

  const [inputs, setInputs] = useState<Record<string, number | string>>(() => {
    if (!config) return {}
    return Object.fromEntries(config.fields.map((f) => [f.id, f.defaultValue]))
  })

  const setField = useCallback((id: string, value: number | string) => {
    setInputs((prev) => ({ ...prev, [id]: value }))
  }, [])

  const computed = useMemo(() => {
    if (!config) return null
    return runCompute(config.computeId, inputs)
  }, [config, inputs])

  const reset = useCallback(() => {
    if (!config) return
    setInputs(Object.fromEntries(config.fields.map((f) => [f.id, f.defaultValue])))
  }, [config])

  if (!config) return <Navigate to="/" replace />

  const meta: CalculatorMeta = config
  const registryEntry = getCalculatorBySlug(slug)
  const content =
    registryEntry?.content ??
    applySeoBundle(
      buildContent(meta, {
        formula: {
          title: `${config.name} Formula`,
          description: `Standard formula used by the ${config.name} for accurate results.`,
          formula: 'See calculation breakdown in results above.',
        },
        faqs: padFaqs(
          [
            {
              question: `What is ${config.name}?`,
              answer: config.description,
            },
            {
              question: `How do I use ${config.name}?`,
              answer: 'Enter your values in the input fields. Results update instantly as you type — no button needed.',
            },
          ],
          config.name,
        ),
        examples: [
          {
            title: 'Example Scenario',
            inputs: config.fields.slice(0, 3).map((f) => ({
              label: f.label,
              value: String(f.defaultValue),
            })),
            result: {
              label: 'Result',
              value: computed?.results[0]?.value ?? '—',
            },
          },
        ],
      }),
      getSeoBundle(config.id),
    )

  const inputStrings = Object.fromEntries(
    Object.entries(inputs).map(([k, v]) => [k, String(v)]),
  )
  const resultStrings = Object.fromEntries(
    (computed?.results ?? []).map((r) => [r.label, r.value]),
  )

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    inputStrings,
    resultStrings,
    !!computed?.results.length,
  )

  return (
    <CalculatorLayout
      meta={meta}
      content={content}
      faqs={content.faqs}
      formula={content.formula}
      example={toLegacyExample(content)}
      onReset={reset}
      resultText={computed?.resultText ?? ''}
      shareParams={computed?.shareParams}
      results={
        computed ? (
          <ResultCard results={computed.results} />
        ) : (
          <ResultCard results={[{ label: 'Result', value: '—', highlight: true }]} />
        )
      }
      charts={
        computed?.chartData?.length ? (
          <PieChartCard title="Breakdown" data={computed.chartData} />
        ) : undefined
      }
    >
      <div className="space-y-5">
        {config.fields.map((field) => (
          <FieldRenderer
            key={field.id}
            field={field}
            value={inputs[field.id] ?? field.defaultValue}
            onChange={(v) => setField(field.id, v)}
          />
        ))}
      </div>
    </CalculatorLayout>
  )
}
