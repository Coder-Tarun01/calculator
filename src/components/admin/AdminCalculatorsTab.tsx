import { useState, useMemo } from 'react'
import { Search, Eye, EyeOff, Star, Flame, TrendingUp, RotateCcw, ExternalLink } from 'lucide-react'
import { calculators } from '@/data/calculators'
import { categories } from '@/data/categories'
import { CATEGORY_LABELS } from '@/constants'
import { useAdmin } from '@/contexts/AdminContext'
import { useUsage, useToast } from '@/contexts/AppContext'
import type { CalculatorCategory } from '@/types'

type StatusFilter = 'all' | 'active' | 'hidden' | 'featured' | 'popular' | 'trending'

export function AdminCalculatorsTab() {
  const { config, toggleCalculatorDisabled, setCalculatorFlag, resetCalculatorOverrides } = useAdmin()
  const { usage } = useUsage()
  const { showToast } = useToast()

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<CalculatorCategory | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const usageMap = useMemo(() => new Map(usage.map((u) => [u.calculatorId, u.count])), [usage])

  const enriched = useMemo(
    () =>
      calculators.map((calc) => {
        const override = config.flagOverrides[calc.id]
        return {
          ...calc,
          isHidden: config.disabledCalculatorIds.includes(calc.id),
          effFeatured: override?.featured ?? Boolean(calc.featured),
          effPopular: override?.popular ?? Boolean(calc.popular),
          effTrending: override?.trending ?? Boolean(calc.trending),
          runs: usageMap.get(calc.id) ?? 0,
        }
      }),
    [config.disabledCalculatorIds, config.flagOverrides, usageMap],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return enriched.filter((calc) => {
      if (categoryFilter !== 'all' && calc.category !== categoryFilter) return false
      if (statusFilter === 'active' && calc.isHidden) return false
      if (statusFilter === 'hidden' && !calc.isHidden) return false
      if (statusFilter === 'featured' && !calc.effFeatured) return false
      if (statusFilter === 'popular' && !calc.effPopular) return false
      if (statusFilter === 'trending' && !calc.effTrending) return false
      if (!q) return true
      return (
        calc.name.toLowerCase().includes(q) ||
        calc.slug.toLowerCase().includes(q) ||
        calc.id.toLowerCase().includes(q)
      )
    })
  }, [enriched, query, categoryFilter, statusFilter])

  const hasOverrides =
    config.disabledCalculatorIds.length > 0 || Object.keys(config.flagOverrides).length > 0

  return (
    <div className="card p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Calculators ({filtered.length} / {calculators.length})</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Toggle visibility or Featured / Popular / Trending badges across the storefront.
          </p>
        </div>
        {hasOverrides && (
          <button
            type="button"
            onClick={() => {
              resetCalculatorOverrides()
              showToast('Reset all calculator overrides')
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Overrides
          </button>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or slug..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as CalculatorCategory | 'all')}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {CATEGORY_LABELS[cat.id]}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="active">Visible Only</option>
          <option value="hidden">Hidden Only</option>
          <option value="featured">Featured</option>
          <option value="popular">Popular</option>
          <option value="trending">Trending</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
              <th className="py-3 pr-4">Calculator</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3 text-right">Runs</th>
              <th className="py-3 px-3 text-center">Visible</th>
              <th className="py-3 px-3 text-center">Featured</th>
              <th className="py-3 px-3 text-center">Popular</th>
              <th className="py-3 pl-3 text-center">Trending</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filtered.map((calc) => (
              <tr key={calc.id} className={calc.isHidden ? 'opacity-50' : ''}>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{calc.name}</span>
                    <a
                      href={`/${calc.slug}`}
                      target="_blank"
                      rel="noopener"
                      title={`Open ${calc.name}`}
                      className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="text-xs text-slate-400">/{calc.slug}</div>
                </td>
                <td className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-xs">
                    {CATEGORY_LABELS[calc.category]}
                  </span>
                </td>
                <td className="py-3 px-3 text-right tabular-nums text-xs text-slate-500">{calc.runs}</td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => toggleCalculatorDisabled(calc.id)}
                    title={calc.isHidden ? 'Show calculator' : 'Hide calculator'}
                    className={`p-1.5 rounded-lg border transition-colors ${
                      calc.isHidden
                        ? 'border-red-200 dark:border-red-900/50 text-red-600 bg-red-50 dark:bg-red-950/30'
                        : 'border-emerald-200 dark:border-emerald-900/50 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30'
                    }`}
                  >
                    {calc.isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => setCalculatorFlag(calc.id, 'featured', !calc.effFeatured)}
                    title="Toggle Featured"
                    className={`p-1.5 rounded-lg border transition-colors ${
                      calc.effFeatured
                        ? 'border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/30'
                        : 'border-slate-200 dark:border-slate-700 text-slate-400'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5" />
                  </button>
                </td>
                <td className="py-3 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => setCalculatorFlag(calc.id, 'popular', !calc.effPopular)}
                    title="Toggle Popular"
                    className={`p-1.5 rounded-lg border transition-colors ${
                      calc.effPopular
                        ? 'border-blue-300 bg-blue-50 text-blue-600 dark:border-blue-700 dark:bg-blue-950/30'
                        : 'border-slate-200 dark:border-slate-700 text-slate-400'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                  </button>
                </td>
                <td className="py-3 pl-3 text-center">
                  <button
                    type="button"
                    onClick={() => setCalculatorFlag(calc.id, 'trending', !calc.effTrending)}
                    title="Toggle Trending"
                    className={`p-1.5 rounded-lg border transition-colors ${
                      calc.effTrending
                        ? 'border-purple-300 bg-purple-50 text-purple-600 dark:border-purple-700 dark:bg-purple-950/30'
                        : 'border-slate-200 dark:border-slate-700 text-slate-400'
                    }`}
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
