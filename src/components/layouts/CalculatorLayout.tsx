import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { CalculatorActions } from '@/components/CalculatorActions'
import { RichContentSections } from '@/components/RichContentSections'
import { CalculatorCard } from '@/components/CalculatorCard'
import { FeedbackWidget } from '@/components/FeedbackWidget'
import {
  getRelatedCalculators,
  getCalculatorsByCategory,
  calculators,
  getCalculatorBySlug,
} from '@/data/calculators'
import { getGuideByCalculatorId } from '@/data/guides/registry'
import { getCategoryById, categories } from '@/data/categories'
import { CATEGORY_LABELS, SITE_NAME } from '@/constants'
import {
  buildCalculatorSeoDescription,
  buildCalculatorSeoTitle,
  formatLastUpdated,
} from '@/utils/seo'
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
    overview: `${meta.name} is a free, instant calculator on ${SITE_NAME}. ${meta.description}`,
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
    limitations: [
      'Estimates only — verify with official sources before major decisions',
      'May not include all fees, taxes, or policy-specific rules',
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
  const popularInCategory = getCalculatorsByCategory(meta.category)
    .filter((c) => c.popular && c.id !== meta.id)
    .slice(0, 4)
  const registryContent = getCalculatorBySlug(meta.slug)?.content
  const richContent = content ?? registryContent ?? buildContentFromLegacy(meta, faqs, formula, example)
  const linkedGuide = getGuideByCalculatorId(meta.id)
  const seoTitle = buildCalculatorSeoTitle(meta)
  const seoDescription = buildCalculatorSeoDescription(meta)
  const lastUpdatedLabel = formatLastUpdated(meta.addedAt)

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: CATEGORY_LABELS[meta.category], path: `/${category?.slug ?? meta.category}` },
    { name: meta.name, path: `/${meta.slug}` },
  ]

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        path={`/${meta.slug}`}
        keywords={meta.keywords}
        faqs={richContent.faqs}
        calculator={meta}
        content={richContent}
        lastUpdated={meta.addedAt}
        breadcrumbs={breadcrumbs}
        type="article"
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" itemScope itemType="https://schema.org/WebPage">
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
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3" itemProp="name">
            {meta.name}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed" itemProp="description">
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
          <RichContentSections
            content={richContent}
            lastUpdated={lastUpdatedLabel}
            calculatorName={meta.name}
            calculatorMeta={meta}
          />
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

        <nav className="mt-12 card p-6 no-print" aria-label="More calculators">
          <h2 className="text-sm font-semibold text-slate-500 mb-4">Explore More</h2>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            <li>
              <Link to="/" className="text-blue-600 dark:text-blue-400 hover:underline">
                ← All {SITE_NAME} Calculators
              </Link>
            </li>
            <li>
              <Link to={`/${category?.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                {CATEGORY_LABELS[meta.category]} category
              </Link>
            </li>
            <li>
              <Link to="/all-calculators" className="text-blue-600 dark:text-blue-400 hover:underline">
                Browse all {calculators.length}+ tools
              </Link>
            </li>
            {linkedGuide && (
              <li>
                <Link to={`/guides/${linkedGuide.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                  Read {meta.shortName} guide
                </Link>
              </li>
            )}
            {popularInCategory.slice(0, 2).map((c) => (
              <li key={c.id}>
                <Link to={`/${c.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-slate-500 no-print">
          {categories
            .filter((c) => c.id !== meta.category)
            .slice(0, 4)
            .map((c) => (
              <Link key={c.id} to={`/${c.slug}`} className="hover:text-blue-600 dark:hover:text-blue-400">
                {c.name}
              </Link>
            ))}
        </div>
      </article>
    </>
  )
}
