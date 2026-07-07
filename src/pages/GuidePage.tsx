import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, ArrowRight } from 'lucide-react'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { CalculatorCard } from '@/components/CalculatorCard'
import { GuideArticle } from '@/components/guides/GuideArticle'
import {
  getRelatedGuides,
  getGuideCategoryPath,
} from '@/data/guides/registry'
import { getRelatedCalculators, getCalculatorById } from '@/data/calculators'
import { getCategoryById } from '@/data/categories'
import { CATEGORY_LABELS } from '@/constants'
import { formatLastUpdated } from '@/utils/seo'
import type { Guide } from '@/data/guides/types'

export function GuideDetailPage({ guide }: { guide: Guide }) {
  const category = getCategoryById(guide.category)
  const categoryPath = getGuideCategoryPath(guide)
  const relatedGuides = getRelatedGuides(guide, 6)
  const calcMeta = getCalculatorById(guide.calculatorId)
  const relatedCalcs = calcMeta
    ? getRelatedCalculators(calcMeta, 6)
    : []

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ]

  return (
    <>
      <SEOHead
        title={guide.title}
        description={guide.description}
        path={`/guides/${guide.slug}`}
        keywords={guide.keywords}
        type="article"
        breadcrumbs={breadcrumbs}
        faqs={guide.content.faqs}
        guide={{
          headline: guide.title,
          datePublished: guide.publishedAt.split('T')[0],
          dateModified: guide.publishedAt.split('T')[0],
        }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: 'Guides', path: '/guides' },
            { label: category?.name.replace(' Calculators', '') ?? CATEGORY_LABELS[guide.category], path: categoryPath },
            { label: guide.title },
          ]}
        />

        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 mb-3">
            <BookOpen className="w-4 h-4" aria-hidden />
            <span>CalcStudio Guide</span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <time dateTime={guide.publishedAt}>{formatLastUpdated(guide.publishedAt)}</time>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{guide.title}</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">{guide.description}</p>
        </motion.header>

        <GuideArticle guide={guide} />

        {relatedGuides.length > 0 && (
          <section className="mt-12" aria-labelledby="related-guides-heading">
            <h2 id="related-guides-heading" className="text-xl font-semibold mb-6">
              Related Guides
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    to={`/guides/${g.slug}`}
                    className="block card p-5 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all group"
                  >
                    <h3 className="font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                      {g.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2">{g.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 mt-3 font-medium">
                      Read guide <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {relatedCalcs.length > 0 && (
          <section className="mt-12" aria-labelledby="related-calcs-heading">
            <h2 id="related-calcs-heading" className="text-xl font-semibold mb-6">
              Related Calculators
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedCalcs.map((calc, i) => (
                <CalculatorCard key={calc.id} calculator={calc} index={i} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  )
}
