import { motion } from 'framer-motion'
import type { ResultItem } from '@/types'
import { cn } from '@/utils/format'

interface ResultCardProps {
  title?: string
  results: ResultItem[]
  className?: string
}

export function ResultCard({ title = 'Results', results, className }: ResultCardProps) {
  const primary = results.find((r) => r.highlight) ?? results[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn('card p-6 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/30 dark:to-slate-900', className)}
    >
      <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">{title}</h3>

      {primary && (
        <div className="mb-6">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{primary.label}</p>
          <p className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {primary.value}
          </p>
          {primary.sublabel && (
            <p className="text-sm text-slate-500 mt-1">{primary.sublabel}</p>
          )}
        </div>
      )}

      {results.length > 1 && (
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-700/60">
          {results
            .filter((r) => r !== primary)
            .map((item) => (
              <div key={item.label}>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">{item.label}</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.value}</p>
              </div>
            ))}
        </div>
      )}
    </motion.div>
  )
}
