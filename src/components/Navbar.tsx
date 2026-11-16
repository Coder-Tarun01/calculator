import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X, Calculator, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { SearchBar } from './SearchBar'
import { ThemeToggle } from './ThemeToggle'
import { KeyboardShortcuts } from './KeyboardShortcuts'
import { categories } from '@/data/categories'
import { SITE_NAME, PORTFOLIO_URL, WEB_DEV_SERVICE_URL } from '@/constants'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 glass">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center group-hover:bg-blue-700 transition-colors">
              <Calculator className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">{SITE_NAME}</span>
          </Link>

          <div className="hidden md:block flex-1 max-w-md mx-4">
            <SearchBar />
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                to={`/${cat.slug}`}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === `/${cat.slug}`
                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {cat.id === 'rupee-interest' ? '₹ Interest' : cat.name.replace(' Calculators', '')}
              </Link>
            ))}
            <Link
              to="/guides"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname.startsWith('/guides')
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              Guides
            </Link>
            <Link
              to="/all-calculators"
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              All
            </Link>
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener"
              title="Tarun Inti Portfolio — Full Stack Developer & UI/UX Designer"
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5"
            >
              <span>Portfolio</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            <KeyboardShortcuts />
            <ThemeToggle className="hidden sm:flex" />
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Toggle search"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden pb-4 overflow-hidden"
            >
              <SearchBar onSelect={() => setSearchOpen(false)} autoFocus />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden pb-4 overflow-hidden border-t border-slate-200 dark:border-slate-800"
            >
              <div className="pt-4 flex flex-col gap-1">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link
                  to="/guides"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Guides
                </Link>
                <Link
                  to="/all-calculators"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  All Calculators
                </Link>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener"
                  title="Tarun Inti Portfolio — Full Stack Developer & UI/UX Designer"
                  className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between text-blue-600 dark:text-blue-400"
                >
                  <span>Tarun Inti Portfolio</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={WEB_DEV_SERVICE_URL}
                  target="_blank"
                  rel="noopener"
                  title="Professional Web Development in Kakinada"
                  className="px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between text-slate-600 dark:text-slate-300"
                >
                  <span>Web Services (Kakinada)</span>
                  <ExternalLink className="w-4 h-4 opacity-70" />
                </a>
                <div className="pt-2 sm:hidden">
                  <ThemeToggle />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
