import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalculatorCard } from '@/components/CalculatorCard'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { SearchBar } from '@/components/SearchBar'
import { calculators, getCalculatorsByCategory } from '@/data/calculators'
import { categories } from '@/data/categories'
import { CATEGORY_LABELS } from '@/constants'
import { useAdmin } from '@/contexts/AdminContext'
import type { CalculatorCategory } from '@/types'
import { STATIC_PAGE_SEO } from '@/data/seo-meta'

export function AllCalculatorsPage() {
  const [filter, setFilter] = useState<CalculatorCategory | 'all'>('all')
  const { applyCalculatorOverrides } = useAdmin()
  const activeAll = applyCalculatorOverrides(calculators)
  const filtered = filter === 'all' ? activeAll : applyCalculatorOverrides(getCalculatorsByCategory(filter))

  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.allCalculators.title}
        description={STATIC_PAGE_SEO.allCalculators.description}
        path="/all-calculators"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'All Calculators', path: '/all-calculators' },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: 'All Calculators' }]} />
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">All Calculators</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            {activeAll.length} free calculators across {categories.length} categories
          </p>
        </motion.div>

        <div className="mb-8 max-w-md">
          <SearchBar />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              filter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                filter === cat.id ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
              }`}
            >
              {CATEGORY_LABELS[cat.id]}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((calc, i) => (
            <CalculatorCard key={calc.id} calculator={calc} index={i} />
          ))}
        </div>
      </div>
    </>
  )
}
