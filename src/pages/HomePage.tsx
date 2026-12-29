import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Shield, Smartphone, BarChart3, Search } from 'lucide-react'
import { SearchBar } from '@/components/SearchBar'
import { CalculatorCard } from '@/components/CalculatorCard'
import { CategoryCard } from '@/components/CalculatorCard'
import { SEOHead } from '@/components/SEOHead'
import { FAQSection } from '@/components/RichContentSections'
import { calculators, getCalculatorById, getRecentlyAdded, getTrending, getCalculatorsByCategory } from '@/data/calculators'
import { categories } from '@/data/categories'
import { CATEGORY_COLORS, SITE_NAME, PORTFOLIO_URL, WEB_DEV_SERVICE_URL } from '@/constants'
import { useRecent, useUsage } from '@/contexts/AppContext'
import { useAdmin } from '@/contexts/AdminContext'
import { HOME_FAQS, STATIC_PAGE_SEO } from '@/data/seo-meta'
import { HistoryPanel } from '@/components/HistoryPanel'
import { HistoryEmptyState } from '@/components/EmptyState'

const features = [
  { icon: Zap, title: 'Instant Results', desc: 'Calculations update in real-time as you type. No submit buttons needed.' },
  { icon: BarChart3, title: 'Visual Charts', desc: 'Beautiful charts for EMI breakdowns, SIP growth, and more.' },
  { icon: Smartphone, title: 'Mobile First', desc: 'Designed for every screen size with large touch targets.' },
  { icon: Shield, title: 'Private & Free', desc: 'No login required. Your data stays on your device. Zero ads.' },
  { icon: Search, title: 'Smart Search', desc: 'Find any calculator instantly with our global search.' },
]

export function HomePage() {
  const { recent } = useRecent()
  const { getMostUsed } = useUsage()
  const { networkWebsites, applyCalculatorOverrides } = useAdmin()
  const activeCalculators = applyCalculatorOverrides(calculators)
  const recentCalcs = recent.map((id) => getCalculatorById(id)).filter(Boolean)
  const popular = activeCalculators.filter((c) => c.popular).slice(0, 8)
  const featured = activeCalculators.filter((c) => c.featured)
  const newest = applyCalculatorOverrides(getRecentlyAdded(12)).slice(0, 8)
  const trending = applyCalculatorOverrides(getTrending())
  const mostUsedIds = getMostUsed(8).map((u) => u.calculatorId)
  const mostUsed = mostUsedIds.map((id) => getCalculatorById(id)).filter(Boolean)

  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.home.title}
        description={STATIC_PAGE_SEO.home.description}
        path="/"
        keywords={[...STATIC_PAGE_SEO.home.keywords]}
        faqs={[...HOME_FAQS]}
        includeOrganization
        includeSearchAction
      />

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 to-white dark:from-blue-950/20 dark:to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Calculate Anything.
              <br />
              <span className="gradient-text">Fast. Accurate. Free.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              {activeCalculators.length}+ premium calculators for finance, health, tax, and more — including free Vaddi /
              rupee interest tools. Instant results with beautiful charts — no ads, no signup.
            </p>
            <div className="mb-10">
              <Link
                to="/rupee-interest"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 dark:text-teal-400 hover:underline"
              >
                Explore ₹ Interest (Vaddi) Calculators
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="max-w-xl mx-auto">
              <SearchBar placeholder="Search calculators... (EMI, Vaddi, BMI, GST, SIP)" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Popular Calculators</h2>
          <Link to="/all-calculators" className="text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 hover:underline">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {popular.map((calc, i) => (
            <CalculatorCard key={calc.id} calculator={calc} index={i} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Browse by Category</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                name={cat.name}
                description={cat.description}
                slug={cat.slug}
                count={applyCalculatorOverrides(getCalculatorsByCategory(cat.id)).length}
                colorClass={CATEGORY_COLORS[cat.id]}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending & Most Used */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-100 dark:border-slate-800">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Trending Today</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {trending.map((calc, i) => (
                <CalculatorCard key={calc.id} calculator={calc} index={i} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6">Most Used</h2>
            {mostUsed.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {mostUsed.map((calc, i) => calc && (
                  <CalculatorCard key={calc.id} calculator={calc} index={i} />
                ))}
              </div>
            ) : (
              <div className="card p-8 text-center text-slate-500 text-sm">
                Use calculators to see your most-used tools here.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured & Recent */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Featured</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {featured.map((calc, i) => (
                <CalculatorCard key={calc.id} calculator={calc} index={i} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6">Recently Used</h2>
            {recentCalcs.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {recentCalcs.slice(0, 4).map((calc, i) => calc && (
                  <CalculatorCard key={calc.id} calculator={calc} index={i} />
                ))}
              </div>
            ) : (
              <HistoryEmptyState />
            )}
          </div>
        </div>
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Recently Added</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {newest.map((calc, i) => (
              <CalculatorCard key={calc.id} calculator={calc} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">Why Choose {SITE_NAME}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering & Custom Solutions Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card p-8 border-blue-100 dark:border-blue-900/50 bg-gradient-to-r from-blue-50/60 via-white to-indigo-50/50 dark:from-blue-950/20 dark:via-slate-900 dark:to-indigo-950/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
              Looking for Custom Web Applications or Computational Tools?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-2">
              CalcStudio is engineered by Tarun Inti, a professional{' '}
              <a
                href={WEB_DEV_SERVICE_URL}
                target="_blank"
                rel="noopener"
                title="Professional Web Development Services in Kakinada"
                className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
              >
                web developer in Kakinada
              </a>
              . Whether you need bespoke financial calculators, SaaS dashboards, or high-performance company websites, get in touch for custom engineering.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Explore past commercial projects and design systems on the{' '}
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener"
                title="Tarun Inti Portfolio"
                className="text-blue-600 dark:text-blue-400 font-medium underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
              >
                Tarun Inti portfolio
              </a>
              .
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              href={WEB_DEV_SERVICE_URL}
              target="_blank"
              rel="noopener"
              title="Custom Web Development Services in Kakinada"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors text-center"
            >
              Web Services (Kakinada) →
            </a>
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener"
              title="Tarun Inti Portfolio"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-center"
            >
              View Portfolio ↗
            </a>
          </div>
        </div>

        <div className="mt-4 px-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-slate-600 dark:text-slate-300">Our Websites:</span>
          {networkWebsites.map((site) => (
            <a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener"
              title={site.title}
              className="hover:text-blue-600 dark:hover:text-blue-400 underline underline-offset-2 transition-colors"
            >
              {site.name}
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <HistoryPanel />
        <div className="mt-12">
          <FAQSection faqs={[...HOME_FAQS]} />
        </div>
      </section>
    </>
  )
}
