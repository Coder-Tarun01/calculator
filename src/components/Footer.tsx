import { Link } from 'react-router-dom'
import { Calculator, ArrowUp } from 'lucide-react'
import { categories } from '@/data/categories'
import { calculators } from '@/data/calculators'
import { SITE_NAME, SITE_TAGLINE, PORTFOLIO_URL, WEB_DEV_SERVICE_URL } from '@/constants'
import { useAdmin } from '@/contexts/AdminContext'

export function Footer() {
  const { networkWebsites, applyCalculatorOverrides } = useAdmin()
  const popular = applyCalculatorOverrides(calculators).filter((c) => c.popular).slice(0, 6)
  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">{SITE_NAME}</span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
              {SITE_TAGLINE} Premium calculators with instant results, charts, and zero ads.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Designed &amp; engineered by{' '}
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener"
                title="Tarun Inti — Full-Stack Developer & Designer Portfolio"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Tarun Inti
              </a>
              , providing professional{' '}
              <a
                href={WEB_DEV_SERVICE_URL}
                target="_blank"
                rel="noopener"
                title="Professional Web Development Services in Kakinada"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                web development services in Kakinada
              </a>{' '}
              and custom web applications.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Categories</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/${cat.slug}`}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Popular Calculators</h3>
            <ul className="space-y-2">
              {popular.map((calc) => (
                <li key={calc.id}>
                  <Link
                    to={`/${calc.slug}`}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {calc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Engineering &amp; Company</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener"
                  title="Tarun Inti Portfolio — Full Stack Developer & UI/UX Designer"
                  className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1 font-medium"
                >
                  Tarun Inti Portfolio ↗
                </a>
              </li>
              <li>
                <a
                  href={WEB_DEV_SERVICE_URL}
                  target="_blank"
                  rel="noopener"
                  title="Custom Web Development Services in Kakinada by Tarun Inti"
                  className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1 font-medium"
                >
                  Web Development (Kakinada) ↗
                </a>
              </li>
              {[
                { label: 'About', path: '/about' },
                { label: 'Contact', path: '/contact' },
                { label: 'Sitemap', path: '/sitemap' },
                { label: 'Privacy Policy', path: '/privacy' },
                { label: 'Terms of Service', path: '/terms' },
                { label: 'Admin', path: '/admin' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Our Websites &amp; Kakinada Services
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {networkWebsites.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener"
                    title={site.title}
                    className="text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {site.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {SITE_NAME}. Engineered by{' '}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener"
              title="Tarun Inti Portfolio"
              className="text-slate-700 dark:text-slate-300 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Tarun Inti
            </a>
            {' '}— professional{' '}
            <a
              href={WEB_DEV_SERVICE_URL}
              target="_blank"
              rel="noopener"
              title="Professional Web Developer in Kakinada"
              className="text-slate-700 dark:text-slate-300 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              web developer in Kakinada
            </a>
            .
          </p>
          <div className="flex items-center gap-3">
            <p className="text-xs text-slate-400">Built for speed, accuracy, and accessibility.</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-blue-600 bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-sm shadow-blue-500/40 hover:from-blue-700 hover:to-blue-600 transition-colors"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
