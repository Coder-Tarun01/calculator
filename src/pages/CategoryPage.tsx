import { Link, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalculatorCard } from '@/components/CalculatorCard'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import {
  FAQSection,
  FormulaSection,
  TipsSection,
  ConclusionSection,
} from '@/components/RichContentSections'
import { getCategoryBySlug, categories } from '@/data/categories'
import { getCalculatorsByCategory, getRecentlyAdded, calculatorBelongsToCategory } from '@/data/calculators'
import { CATEGORY_SEO, getCategorySeoTitle, getCategoryKeywords } from '@/data/seo-meta'
import { padFaqs } from '@/data/content-helpers'
import { CATEGORY_LABELS } from '@/constants'
import { useAdmin } from '@/contexts/AdminContext'
import { truncateDescription } from '@/utils/seo'

function Prose({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {text.split(/\n\n+/).map((para, i) => (
        <p key={i} className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line">
          {para}
        </p>
      ))}
    </div>
  )
}

export function CategoryPage() {
  const { pathname } = useLocation()
  const categorySlug = pathname.replace(/^\//, '')
  const cat = getCategoryBySlug(categorySlug)
  const { applyCalculatorOverrides } = useAdmin()

  if (!cat) return <Navigate to="/" replace />

  const calcs = applyCalculatorOverrides(getCalculatorsByCategory(cat.id))
  const seo = CATEGORY_SEO[cat.id]
  const popular = calcs.filter((c) => c.popular).slice(0, 6)
  const recent = getRecentlyAdded(20).filter((c) => calculatorBelongsToCategory(c, cat.id)).slice(0, 4)
  const relatedCategories = categories.filter((c) => c.id !== cat.id).slice(0, 4)

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: cat.name, path: `/${cat.slug}` },
  ]
  const categoryFaqs = padFaqs(seo.faqs, cat.name)
  const hasRichSeo = !!(seo.whatIs || seo.howItWorks || seo.formula || seo.examples?.length)

  return (
    <>
      <SEOHead
        title={getCategorySeoTitle(cat.id)}
        description={truncateDescription(seo.description)}
        path={`/${cat.slug}`}
        keywords={getCategoryKeywords(cat.id, seo)}
        faqs={categoryFaqs}
        breadcrumbs={breadcrumbs}
        itemList={calcs.map((c) => ({ name: c.name, url: `/${c.slug}` }))}
        howTo={
          seo.howToSteps?.length
            ? {
                name: seo.title,
                description: seo.description,
                steps: seo.howToSteps,
              }
            : undefined
        }
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: cat.name }]} />
        <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{cat.name}</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed mb-4">
            {seo.introduction}
          </p>
          <p className="text-sm text-slate-500">
            <strong>Who should use these tools:</strong> {seo.audience}
          </p>
          {cat.id === 'rupee-interest' && (
            <p className="mt-4 text-sm">
              <Link
                to="/guides/vaddi-rupee-interest-calculator-guide"
                className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                Read the complete Vaddi &amp; rupee interest guide →
              </Link>
            </p>
          )}
        </motion.header>

        {popular.length > 0 && (
          <section className="mb-12" aria-labelledby="popular-cat-heading">
            <h2 id="popular-cat-heading" className="text-xl font-semibold mb-6">
              Popular {CATEGORY_LABELS[cat.id]} Calculators
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {popular.map((calc, i) => (
                <CalculatorCard key={calc.id} calculator={calc} index={i} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-12" aria-labelledby="all-cat-heading">
          <h2 id="all-cat-heading" className="text-xl font-semibold mb-6">
            All {CATEGORY_LABELS[cat.id]} Calculators ({calcs.length})
          </h2>
          {calcs.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {calcs.map((calc, i) => (
                <CalculatorCard key={calc.id} calculator={calc} index={i} />
              ))}
            </div>
          ) : (
            <div className="card p-12 text-center">
              <p className="text-slate-500">More {CATEGORY_LABELS[cat.id].toLowerCase()} calculators coming soon.</p>
            </div>
          )}
        </section>

        {hasRichSeo && (
          <div className="mb-12 space-y-6">
            {seo.whatIs && (
              <section className="card p-6" aria-labelledby="cat-what-heading">
                <h2 id="cat-what-heading" className="text-lg font-semibold mb-4">
                  What is Vaddi / Rupee Interest?
                </h2>
                <Prose text={seo.whatIs} />
              </section>
            )}
            {seo.whyUse && (
              <section className="card p-6" aria-labelledby="cat-why-heading">
                <h2 id="cat-why-heading" className="text-lg font-semibold mb-4">
                  Why use a Vaddi calculator?
                </h2>
                <Prose text={seo.whyUse} />
              </section>
            )}
            {seo.howItWorks && (
              <section className="card p-6" aria-labelledby="cat-how-heading">
                <h2 id="cat-how-heading" className="text-lg font-semibold mb-4">
                  How to use these rupee interest tools
                </h2>
                <Prose text={seo.howItWorks} />
                {seo.howToSteps && seo.howToSteps.length > 0 && (
                  <ol className="mt-4 space-y-2 list-decimal list-inside text-sm text-slate-600 dark:text-slate-400">
                    {seo.howToSteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                )}
              </section>
            )}
            {seo.formula && <FormulaSection formula={seo.formula} />}
            {seo.examples && seo.examples.length > 0 && (
              <section className="card p-6" aria-labelledby="cat-examples-heading">
                <h2 id="cat-examples-heading" className="text-lg font-semibold mb-4">
                  Worked examples
                </h2>
                <div className="space-y-6">
                  {seo.examples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                      <h3 className="font-medium mb-3">{ex.title}</h3>
                      <dl className="grid sm:grid-cols-2 gap-2 text-sm mb-3">
                        {ex.inputs.map((inp) => (
                          <div key={inp.label}>
                            <dt className="text-slate-500">{inp.label}</dt>
                            <dd className="font-medium">{inp.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="text-sm">
                        <span className="text-slate-500">{ex.result.label}: </span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">{ex.result.value}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {seo.tips && seo.tips.length > 0 && <TipsSection items={seo.tips} title="Tips for Vaddi & rupee interest" />}
            {seo.conclusion && (
              <ConclusionSection text={seo.conclusion} title="Start with a free Vaddi calculator" />
            )}
          </div>
        )}

        {recent.length > 0 && (
          <section className="mb-12" aria-labelledby="recent-cat-heading">
            <h2 id="recent-cat-heading" className="text-xl font-semibold mb-6">
              Recently Added
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recent.map((calc, i) => (
                <CalculatorCard key={calc.id} calculator={calc} index={i} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-12">
          <FAQSection faqs={categoryFaqs} />
        </section>

        <nav aria-label="Related categories">
          <h2 className="text-lg font-semibold mb-4">Related Categories</h2>
          <ul className="flex flex-wrap gap-3">
            {relatedCategories.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/${c.slug}`}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
