import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import type { CalculatorMeta } from '@/types'
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/constants'
import { useFavorites } from '@/contexts/AppContext'
import { cn } from '@/utils/format'

interface CalculatorCardProps {
  calculator: CalculatorMeta
  index?: number
}

export function CalculatorCard({ calculator, index = 0 }: CalculatorCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="h-full"
    >
      <Link
        to={`/${calculator.slug}`}
        className="group block card p-5 h-full min-h-[168px] hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all"
      >
        <div className="flex items-start justify-between mb-3">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg', CATEGORY_COLORS[calculator.category])}>
            {calculator.shortName.charAt(0)}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              toggleFavorite(calculator.id)
            }}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={isFavorite(calculator.id) ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star
              className={cn(
                'w-4 h-4',
                isFavorite(calculator.id)
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-slate-300 group-hover:text-slate-400',
              )}
            />
          </button>
        </div>
        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
          {calculator.name}
        </h3>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{calculator.description}</p>
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">{CATEGORY_LABELS[calculator.category]}</span>
            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
          </div>
          <div className="mt-2 min-h-5">
            {calculator.isNew && (
              <span className="inline-block text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                New
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

interface CategoryCardProps {
  name: string
  description: string
  slug: string
  count: number
  colorClass: string
  index?: number
}

export function CategoryCard({ name, description, slug, count, colorClass, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={`/${slug}`}
        className="group block card p-6 hover:shadow-md transition-all"
      >
        <div className={cn('w-12 h-12 rounded-2xl mb-4', colorClass)} />
        <h3 className="font-semibold text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {name}
        </h3>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">{description}</p>
        <p className="text-xs text-slate-400 mt-3">{count} calculators</p>
      </Link>
    </motion.div>
  )
}
