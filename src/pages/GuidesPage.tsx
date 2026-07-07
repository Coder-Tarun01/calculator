import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, ArrowRight } from 'lucide-react'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { guides, getGuidesByCategory } from '@/data/guides/registry'
import { categories } from '@/data/categories'
import { CATEGORY_LABELS } from '@/constants'

export function GuidesPage() {
  const byCategory = categories
    .map((cat) => ({
      ...cat,
      guides: getGuidesByCategory(cat.id),
    }))
    .filter((c) => c.guides.length > 0)

  return (
    <>
      <SEOHead
        title="Guides & Tutorials"
        description={`In-depth guides for every CalcStudio calculator — EMI, SIP, GST, BMI, salary, and ${guides.length}+ more. Learn the math, avoid mistakes, and use our free tools.`}
        path="/guides"
        keywords={['calculator guides', 'finance guides', 'emi guide', 'sip guide', 'gst guide']}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'Guides' }]} />

        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-3">
            <BookOpen className="w-5 h-5" aria-hidden />
            <span className="text-sm font-medium">Educational Resources</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Guides & Tutorials</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Deep-dive articles for every calculator on CalcStudio. Learn how each calculation works, see real examples,
            and use our free tools with confidence.
          </p>
        </motion.header>

        {byCategory.map((cat) => (
          <section key={cat.id} className="mb-12" aria-labelledby={`guides-${cat.id}`}>
            <div className="flex items-center justify-between mb-6">
              <h2 id={`guides-${cat.id}`} className="text-xl font-semibold">
                {CATEGORY_LABELS[cat.id]} Guides
              </h2>
              <Link
                to={`/${cat.slug}`}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                {cat.name} →
              </Link>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cat.guides.map((guide, i) => (
                <motion.li
                  key={guide.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Link
                    to={`/guides/${guide.slug}`}
                    className="block card p-5 h-full hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all group"
                  >
                    <h3 className="font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-3 mb-4">{guide.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 font-medium">
                      Read guide <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
