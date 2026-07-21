import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Search, X, Clock, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { searchCalculators } from '@/data/calculators'
import { CATEGORY_LABELS, POPULAR_SEARCHES } from '@/constants'
import { cn } from '@/utils/format'
import { useSearchHistory } from '@/contexts/AppContext'
import { trackSearch } from '@/services/analytics'
import { SearchEmptyState } from '@/components/EmptyState'
import type { CalculatorCategory, CalculatorMeta } from '@/types'
import { categories } from '@/data/categories'

interface SearchBarProps {
  className?: string
  placeholder?: string
  autoFocus?: boolean
  onSelect?: () => void
}

export function SearchBar({
  className,
  placeholder = 'Search calculators...',
  autoFocus,
  onSelect,
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [categoryFilter, setCategoryFilter] = useState<CalculatorCategory | 'all'>('all')
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({})
  const containerRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const navigate = useNavigate()
  const { searchHistory, addSearch } = useSearchHistory()

  const filtered = searchCalculators(
    query,
    categoryFilter === 'all' ? undefined : categoryFilter,
  )

  const showPopular = !query.trim()
  const displayList: CalculatorMeta[] = filtered

  const updatePosition = useCallback(() => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setDropdownStyle({
      position: 'fixed',
      top: rect.bottom + 8,
      left: rect.left,
      width: rect.width,
      zIndex: 9999,
    })
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [open, updatePosition])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const t = e.target as Node
      if (containerRef.current?.contains(t)) return
      if (dropdownRef.current?.contains(t)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    setActiveIndex(0)
    optionRefs.current = []
  }, [query, categoryFilter])

  useEffect(() => {
    if (!open) return
    const listEl = listRef.current
    const optionEl = optionRefs.current[activeIndex]
    if (!listEl || !optionEl) return
    const optionTop = optionEl.offsetTop
    const optionBottom = optionTop + optionEl.offsetHeight
    const viewTop = listEl.scrollTop
    const viewBottom = viewTop + listEl.clientHeight

    if (optionTop < viewTop) {
      listEl.scrollTop = optionTop
    } else if (optionBottom > viewBottom) {
      listEl.scrollTop = optionBottom - listEl.clientHeight
    }
  }, [activeIndex, open, displayList.length])

  const select = (calc: CalculatorMeta) => {
    if (query.trim()) {
      addSearch(query.trim())
      trackSearch(query.trim(), filtered.length)
    }
    navigate(`/${calc.slug}`)
    setQuery('')
    setOpen(false)
    onSelect?.()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (displayList.length === 0) return
      if (!open) {
        setOpen(true)
        setActiveIndex(0)
        return
      }
      setActiveIndex((i) => Math.min(i + 1, displayList.length - 1))
      return
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (displayList.length === 0) return
      if (!open) {
        setOpen(true)
        setActiveIndex(0)
        return
      }
      setActiveIndex((i) => Math.max(i - 1, 0))
      return
    }

    if (e.key === 'Enter') {
      if (!displayList[activeIndex]) return
      e.preventDefault()
      select(displayList[activeIndex])
      return
    }

    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      inputRef.current?.blur()
    }
  }

  const dropdown = (
    <AnimatePresence>
      {open && (
          <motion.div
          ref={dropdownRef}
          id="search-results"
          role="listbox"
          style={dropdownStyle}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        >
          <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={cn('px-2.5 py-1 text-xs rounded-lg', categoryFilter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800')}
            >
              All
            </button>
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={cn('px-2.5 py-1 text-xs rounded-lg', categoryFilter === cat.id ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800')}
              >
                {CATEGORY_LABELS[cat.id]}
              </button>
            ))}
          </div>

          <div ref={listRef} className="max-h-80 overflow-y-auto scrollbar-hide">
            {showPopular && searchHistory.length > 0 && (
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-medium text-slate-400 flex items-center gap-1 mb-1">
                  <Clock className="w-3 h-3" /> Recent
                </p>
                <div className="flex flex-wrap gap-1">
                  {searchHistory.slice(0, 4).map((s) => (
                    <button
                      key={s.query}
                      type="button"
                      onClick={() => { setQuery(s.query); setOpen(true) }}
                      className="text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      {s.query}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showPopular && (
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-medium text-slate-400 flex items-center gap-1 mb-1">
                  <TrendingUp className="w-3 h-3" /> Popular
                </p>
                <div className="flex flex-wrap gap-1">
                  {POPULAR_SEARCHES.slice(0, 5).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => { setQuery(s.split(' ')[0]); setOpen(true) }}
                      className="text-xs px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {displayList.length === 0 ? (
              <div className="p-4">
                <SearchEmptyState query={query} />
              </div>
            ) : (
              displayList.map((calc, i) => (
                <button
                  key={calc.id}
                  id={`search-option-${calc.id}`}
                  ref={(el) => {
                    optionRefs.current[i] = el
                  }}
                  type="button"
                  role="option"
                  aria-selected={i === activeIndex}
                  onClick={() => select(calc)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-3 text-left transition-colors',
                    i === activeIndex
                      ? 'bg-blue-200 dark:bg-blue-800/70 dark:text-blue-50'
                      : 'hover:bg-blue-100 dark:hover:bg-slate-700/80',
                  )}
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{calc.name}</p>
                    <p className="text-xs text-slate-500">{CATEGORY_LABELS[calc.category]}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          aria-label="Search calculators"
          aria-expanded={open}
          aria-controls="search-results"
          aria-autocomplete="list"
          role="combobox"
          autoComplete="off"
          inputMode="search"
          enterKeyHint="search"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" aria-label="Clear search">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {typeof document !== 'undefined' && createPortal(dropdown, document.body)}
    </div>
  )
}
