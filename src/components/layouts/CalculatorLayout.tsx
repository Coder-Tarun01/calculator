import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { CalculatorActions } from '@/components/CalculatorActions'
import { RichContentSections } from '@/components/RichContentSections'
import { CalculatorCard } from '@/components/CalculatorCard'
import { FeedbackWidget } from '@/components/FeedbackWidget'
import { getRelatedCalculators } from '@/data/calculators'
import { getCategoryById } from '@/data/categories'
import { CATEGORY_LABELS } from '@/constants'
import type { CalculatorMeta, CalculatorContent, FAQItem, FormulaSection, WorkedExample } from '@/types'

interface CalculatorLayoutProps {
  meta: CalculatorMeta
  content?: CalculatorContent
  faqs: FAQItem[]
  formula: FormulaSection
  example: WorkedExample
  children: React.ReactNode
  results?: React.ReactNode
  charts?: React.ReactNode
  compare?: React.ReactNode
  onReset: () => void
  resultText: string
  shareParams?: Record<string, string>
}

function buildContentFromLegacy(
  meta: CalculatorMeta,
  faqs: FAQItem[],
  formula: FormulaSection,
  example: WorkedExample,
): CalculatorContent {
  return {
    overview: `${meta.name} is a free, instant calculator on Calcify. ${meta.description}`,
    usageSteps: [
      `Open ${meta.name} and review the input fields`,
      'Enter your values — results update automatically',
      'Check the results card and any charts for a full breakdown',
      'Copy, share, print, or download your results',
    ],
    advantages: [
      'Make informed decisions with accurate estimates before committing',
      'Compare scenarios instantly without spreadsheets',
      'Free, private, and works on any device',
    ],
    commonMistakes: [
      'Entering monthly values when the field expects yearly (or vice versa)',
      'Using rounded interest rates instead of exact bank rates',
      'Ignoring taxes, fees, or deductions in the final amount',
    ],
    formula,
    examples: [example],
    faqs,
  }
}

export function CalculatorLayout({
  meta,
  content,
  faqs,
  formula,
  example,
  children,
  results,
  charts,
  compare,
  onReset,
  resultText,
  shareParams,
}: CalculatorLayoutProps) {
  const printRef = useRef<HTMLDivElement>(null)
  const category = getCategoryById(meta.category)
  const related = getRelatedCalculators(meta)
  const richContent = content ?? buildContentFromLegacy(meta, faqs, formula, example)

  const breadcrumbs = [
    { name: CATEGORY_LABELS[meta.category], path: `/${category?.slug ?? meta.category}` },
    { name: meta.name, path: `/${meta.slug}` },
  ]

  return (
    <>
      <SEOHead
        title={meta.name}
        description={meta.description}
        path={`/${meta.slug}`}
        keywords={meta.keywords}
        faqs={richContent.faqs}
        calculatorName={meta.name}
        breadcrumbs={[{ name: 'Home', path: '/' }, ...breadcrumbs]}
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: CATEGORY_LABELS[meta.category], path: `/${category?.slug}` },
            { label: meta.name },
          ]}
        />

        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{meta.name}</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {meta.description}
          </p>
        </motion.header>

        <CalculatorActions
          calculatorId={meta.id}
          calculatorName={meta.name}
          calculatorSlug={meta.slug}
          onReset={onReset}
          resultText={resultText}
          shareParams={shareParams}
          printRef={printRef}
        />

        <div ref={printRef} data-pdf-export className="mt-6 space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <section className="card p-6" aria-label="Calculator inputs">
              <h2 className="text-sm font-medium text-slate-500 mb-5">Enter Details</h2>
              {children}
            </section>
            {results && <section aria-label="Calculator results">{results}</section>}
          </div>

          {compare}
          {charts && <div className="grid lg:grid-cols-2 gap-6">{charts}</div>}
        </div>

        <div className="mt-12 space-y-6">
          <RichContentSections content={richContent} />
          <FeedbackWidget calculatorId={meta.id} calculatorName={meta.name} />
        </div>

        {related.length > 0 && (
          <section className="mt-12" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-xl font-semibold mb-6">
              Related Calculators
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map((calc, i) => (
                <CalculatorCard key={calc.id} calculator={calc} index={i} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-8 text-center no-print">
          <Link
            to={`/${category?.slug}`}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            View all {CATEGORY_LABELS[meta.category]} calculators →
          </Link>
        </div>
      </article>
    </>
  )
}
