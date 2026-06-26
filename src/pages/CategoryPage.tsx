import { Link, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalculatorCard } from '@/components/CalculatorCard'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { FAQSection } from '@/components/RichContentSections'
import { getCategoryBySlug, categories } from '@/data/categories'
import { getCalculatorsByCategory, getRecentlyAdded } from '@/data/calculators'
import { CATEGORY_SEO, getCategorySeoTitle } from '@/data/seo-meta'
import { padFaqs } from '@/data/content-helpers'
import { CATEGORY_LABELS } from '@/constants'
import { truncateDescription } from '@/utils/seo'

export function CategoryPage() {
  const { pathname } = useLocation()
  const categorySlug = pathname.replace(/^\//, '')
  const cat = getCategoryBySlug(categorySlug)

  if (!cat) return <Navigate to="/" replace />

  const calcs = getCalculatorsByCategory(cat.id)
  const seo = CATEGORY_SEO[cat.id]
  const popular = calcs.filter((c) => c.popular).slice(0, 6)
  const recent = getRecentlyAdded(20).filter((c) => c.category === cat.id).slice(0, 4)
  const relatedCategories = categories.filter((c) => c.id !== cat.id).slice(0, 4)

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: cat.name, path: `/${cat.slug}` },
  ]
  const categoryFaqs = padFaqs(seo.faqs, cat.name)

  return (
    <>
      <SEOHead
        title={getCategorySeoTitle(cat.id)}
        description={truncateDescription(seo.description)}
        path={`/${cat.slug}`}
        keywords={[cat.name.toLowerCase(), `${cat.id} calculator`, 'free calculator']}
        faqs={categoryFaqs}
        breadcrumbs={breadcrumbs}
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
