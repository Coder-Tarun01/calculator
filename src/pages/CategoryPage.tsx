import { useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalculatorCard } from '@/components/CalculatorCard'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { getCategoryBySlug } from '@/data/categories'
import { getCalculatorsByCategory } from '@/data/calculators'

export function CategoryPage() {
  const { pathname } = useLocation()
  const categorySlug = pathname.replace(/^\//, '')
  const cat = getCategoryBySlug(categorySlug)

  if (!cat) return <Navigate to="/" replace />

  const calcs = getCalculatorsByCategory(cat.id)

  return (
    <>
      <SEOHead
        title={cat.name}
        description={cat.description}
        path={`/${cat.slug}`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: cat.name }]} />
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{cat.name}</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mb-10">{cat.description}</p>
        </motion.div>

        {calcs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {calcs.map((calc, i) => (
              <CalculatorCard key={calc.id} calculator={calc} index={i} />
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center">
            <p className="text-slate-500 mb-2">No calculators in this category yet.</p>
            <p className="text-sm text-slate-400">We're adding more tools soon. Check back later!</p>
          </div>
        )}
      </div>
    </>
  )
}
