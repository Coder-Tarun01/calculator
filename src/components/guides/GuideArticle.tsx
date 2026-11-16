import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Guide } from '@/data/guides/types'
import { getGuideCategoryPath } from '@/data/guides/registry'
import { getCategoryById } from '@/data/categories'
import { CATEGORY_LABELS, PORTFOLIO_URL, WEB_DEV_SERVICE_URL } from '@/constants'

function Prose({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\n+/).filter(Boolean).map((p, i) => (
        <p key={i} className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 last:mb-0">
          {p}
        </p>
      ))}
    </>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="card p-6" aria-labelledby={id}>
      <h2 id={id} className="text-xl font-semibold mb-4">
        {title}
      </h2>
      {children}
    </section>
  )
}

function FAQBlock({ faqs }: { faqs: Guide['content']['faqs'] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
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
            <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{faq.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const { content } = guide
  const category = getCategoryById(guide.category)
  const categoryPath = getGuideCategoryPath(guide)

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <Prose text={content.introduction} />
        <p className="mt-4 text-sm">
          <Link to={`/${guide.calculatorSlug}`} className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
            Jump to the free {guide.calculatorName} →
          </Link>
        </p>
      </section>

      <Section id="what-is" title="What Is It?">
        <Prose text={content.whatIs} />
      </Section>

      <Section id="why-it-matters" title="Why It Matters">
        <Prose text={content.whyItMatters} />
      </Section>

      <Section id="when-to-use" title="When Should You Use It?">
        <Prose text={content.whenToUse} />
      </Section>

      <Section id="how-it-works" title="How It Works">
        <Prose text={content.howItWorks} />
      </Section>

      <Section id="steps" title="Step-by-Step Explanation">
        <ol className="space-y-3">
          {content.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-slate-600 dark:text-slate-400 pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <section className="space-y-4" aria-labelledby="examples-heading">
        <h2 id="examples-heading" className="text-xl font-semibold px-1">
          Real-Life Examples
        </h2>
        {content.realLifeExamples.map((ex, i) => (
          <article key={i} className="card p-6">
            <h3 className="text-base font-semibold mb-3">{ex.title}</h3>
            <Prose text={ex.body} />
          </article>
        ))}
      </section>

      <Section id="mistakes" title="Common Mistakes">
        <ul className="space-y-2">
          {content.commonMistakes.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="text-amber-500 mt-0.5">!</span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tips" title="Tips">
        <ul className="space-y-2">
          {content.tips.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="text-emerald-500 mt-0.5">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" title="Frequently Asked Questions">
        <FAQBlock faqs={content.faqs} />
      </Section>

      <Section id="summary" title="Summary">
        <Prose text={content.summary} />
      </Section>

      <section className="card p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800 text-center">
        <h2 className="text-xl font-bold mb-2">Use Our Free {guide.calculatorName}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 max-w-lg mx-auto">
          Put this guide into practice — get instant results with charts and shareable output. No signup required.
        </p>
        <Link
          to={`/${guide.calculatorSlug}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
        >
          Open {guide.calculatorName}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      <section
        className="card p-6 border-blue-100 dark:border-blue-900/40 bg-gradient-to-r from-blue-50/40 via-white to-indigo-50/30 dark:from-blue-950/20 dark:via-slate-900 dark:to-indigo-950/20"
        aria-labelledby="guide-author-heading"
      >
        <h2 id="guide-author-heading" className="text-lg font-semibold mb-2">
          About the Author &amp; Engineering Services
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
          This comprehensive guide and the underlying {guide.calculatorName} are authored and maintained by{' '}
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener"
            title="Tarun Inti Portfolio — Full Stack Developer & UI/UX Designer"
            className="font-medium text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
          >
            Tarun Inti
          </a>
          , a full-stack engineer building fast, accessible web products.
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Need custom computational calculators, dashboards, or high-performance websites for your enterprise? Discover{' '}
          <a
            href={WEB_DEV_SERVICE_URL}
            target="_blank"
            rel="noopener"
            title="Custom Web Development Services in Kakinada by Tarun Inti"
            className="font-medium text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
          >
            custom web and application development services in Kakinada
          </a>{' '}
          or inspect full-stack case studies on the{' '}
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener"
            title="Tarun Inti Portfolio"
            className="font-medium text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
          >
            Tarun Inti portfolio
          </a>
          .
        </p>
      </section>

      <nav className="card p-6 text-sm" aria-label="Guide navigation">
        <p className="text-slate-500 mb-3">Explore more on CalcStudio</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          <li>
            <Link to={categoryPath} className="text-blue-600 dark:text-blue-400 hover:underline">
              {CATEGORY_LABELS[guide.category]} calculators
            </Link>
          </li>
          <li>
            <Link to="/guides" className="text-blue-600 dark:text-blue-400 hover:underline">
              All guides
            </Link>
          </li>
          {category && (
            <li>
              <Link to="/all-calculators" className="text-blue-600 dark:text-blue-400 hover:underline">
                Browse calculators
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  )
}
