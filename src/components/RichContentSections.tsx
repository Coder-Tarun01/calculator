import { useState } from 'react'
import { ChevronDown, BookOpen, ListOrdered, TrendingUp, AlertTriangle, Info, Scale } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { CalculatorContent, FAQItem, FormulaSection, WorkedExample } from '@/types'

export function OverviewSection({ overview }: { overview: string }) {
  return (
    <section className="card p-6" aria-labelledby="overview-heading">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden />
        <h2 id="overview-heading" className="text-lg font-semibold">
          Overview
        </h2>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{overview}</p>
    </section>
  )
}

export function UsageGuideSection({ steps }: { steps: string[] }) {
  return (
    <section className="card p-6" aria-labelledby="usage-heading">
      <div className="flex items-center gap-2 mb-4">
        <ListOrdered className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden />
        <h2 id="usage-heading" className="text-lg font-semibold">
          Step-by-Step Guide
        </h2>
      </div>
      <ol className="space-y-3">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 text-sm">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center">
              {i + 1}
            </span>
            <span className="text-slate-600 dark:text-slate-400 pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function AdvantagesSection({ items }: { items: string[] }) {
  return (
    <section className="card p-6" aria-labelledby="advantages-heading">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-emerald-600" aria-hidden />
        <h2 id="advantages-heading" className="text-lg font-semibold">
          Why Calculate First?
        </h2>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
            <span className="text-emerald-500 mt-0.5">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function CommonMistakesSection({ items }: { items: string[] }) {
  return (
    <section className="card p-6" aria-labelledby="mistakes-heading">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-amber-500" aria-hidden />
        <h2 id="mistakes-heading" className="text-lg font-semibold">
          Common Mistakes
        </h2>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
            <span className="text-amber-500 mt-0.5">!</span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="card p-6" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-lg font-semibold mb-4">
        Frequently Asked Questions
      </h2>
      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              aria-expanded={openIndex === i}
            >
              {faq.question}
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
              />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}

export function FormulaSection({ formula }: { formula: FormulaSection }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="card p-6" aria-labelledby="formula-heading">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left"
        aria-expanded={open}
      >
        <h2 id="formula-heading" className="text-lg font-semibold">
          {formula.title}
        </h2>
        <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {formula.description}
            </p>
            <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-sm text-center overflow-x-auto">
              {formula.formula}
            </div>
            {formula.variables && formula.variables.length > 0 && (
              <dl className="mt-4 grid sm:grid-cols-2 gap-2">
                {formula.variables.map((v) => (
                  <div key={v.symbol} className="text-sm">
                    <dt className="font-mono font-medium text-blue-600 dark:text-blue-400">{v.symbol}</dt>
                    <dd className="text-slate-500">{v.meaning}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export function ExampleSection({ example }: { example: WorkedExample }) {
  return (
    <section className="card p-6" aria-labelledby="example-heading">
      <h2 id="example-heading" className="text-lg font-semibold mb-4">
        {example.title}
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-3">
          {example.inputs.map((input) => (
            <div key={input.label} className="flex justify-between text-sm">
              <span className="text-slate-500">{input.label}</span>
              <span className="font-medium">{input.value}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30">
          <div className="text-center">
            <p className="text-sm text-slate-500 mb-1">{example.result.label}</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{example.result.value}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ExamplesSection({ examples }: { examples: WorkedExample[] }) {
  if (examples.length <= 1) {
    return examples[0] ? <ExampleSection example={examples[0]} /> : null
  }
  return (
    <section className="space-y-4" aria-labelledby="examples-heading">
      <h2 id="examples-heading" className="text-lg font-semibold px-1">
        Worked Examples
      </h2>
      {examples.map((ex, i) => (
        <ExampleSection key={i} example={ex} />
      ))}
    </section>
  )
}

export function HowItWorksSection({ text }: { text: string }) {
  return (
    <section className="card p-6" aria-labelledby="how-heading">
      <div className="flex items-center gap-2 mb-4">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden />
        <h2 id="how-heading" className="text-lg font-semibold">
          How It Works
        </h2>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{text}</p>
    </section>
  )
}

export function LimitationsSection({ items }: { items: string[] }) {
  if (!items.length) return null
  return (
    <section className="card p-6" aria-labelledby="limitations-heading">
      <div className="flex items-center gap-2 mb-4">
        <Scale className="w-5 h-5 text-slate-500" aria-hidden />
        <h2 id="limitations-heading" className="text-lg font-semibold">
          Limitations
        </h2>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
            <span className="text-slate-400 mt-0.5">•</span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function LastUpdatedSection({ date }: { date: string }) {
  return (
    <p className="text-xs text-slate-400 text-center no-print" aria-label={`Last updated ${date}`}>
      Last updated: <time dateTime={date}>{date}</time>
    </p>
  )
}

export function RichContentSections({ content, lastUpdated }: { content: CalculatorContent; lastUpdated?: string }) {
  const howItWorks =
    content.howItWorks ??
    'Enter your values in the calculator form. Results are computed instantly using standard formulas — no button to press. Adjust inputs anytime to compare scenarios.'

  return (
    <>
      <OverviewSection overview={content.overview} />
      <HowItWorksSection text={howItWorks} />
      <UsageGuideSection steps={content.usageSteps} />
      <ExamplesSection examples={content.examples} />
      <FormulaSection formula={content.formula} />
      <AdvantagesSection items={content.advantages} />
      <LimitationsSection items={content.limitations ?? []} />
      <CommonMistakesSection items={content.commonMistakes} />
      <FAQSection faqs={content.faqs} />
      {lastUpdated && <LastUpdatedSection date={lastUpdated} />}
    </>
  )
}
