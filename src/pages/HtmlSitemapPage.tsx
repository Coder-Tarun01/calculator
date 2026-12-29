import { Link } from 'react-router-dom'
import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { calculators, getCalculatorsByCategory } from '@/data/calculators'
import { categories } from '@/data/categories'
import { guides } from '@/data/guides/registry'
import { STATIC_PAGE_SEO } from '@/data/seo-meta'
import { SITE_NAME } from '@/constants'
import { useAdmin } from '@/contexts/AdminContext'

export function HtmlSitemapPage() {
  const { networkWebsites } = useAdmin()
  const byCategory = categories.map((cat) => ({
    ...cat,
    calcs: getCalculatorsByCategory(cat.id),
  }))

  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.sitemap.title}
        description={STATIC_PAGE_SEO.sitemap.description}
        path="/sitemap"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Sitemap', path: '/sitemap' },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ label: 'Sitemap' }]} />
        <h1 className="text-3xl font-bold mb-2">HTML Sitemap</h1>
        <p className="text-slate-500 mb-8 text-sm">
          All {calculators.length} calculators, {guides.length} guides, and pages on {SITE_NAME}. XML sitemap:{' '}
          <a href="/sitemap.xml" className="text-blue-600 dark:text-blue-400 hover:underline">
            sitemap.xml
          </a>
        </p>

        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-3">Main Pages</h2>
          <ul className="space-y-1 text-sm">
            {[
              { label: 'Home', path: '/' },
              { label: 'All Calculators', path: '/all-calculators' },
              { label: 'Guides', path: '/guides' },
              { label: 'About', path: '/about' },
              { label: 'Contact', path: '/contact' },
              { label: 'Privacy Policy', path: '/privacy' },
              { label: 'Terms of Service', path: '/terms' },
            ].map((p) => (
              <li key={p.path}>
                <Link to={p.path} className="text-blue-600 dark:text-blue-400 hover:underline">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-3">Our Websites &amp; Kakinada Services</h2>
          <ul className="space-y-1 text-sm">
            {networkWebsites.map((site) => (
              <li key={site.url}>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener"
                  title={site.title}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {site.name} ↗
                </a>
                <span className="text-slate-400 ml-2">— {site.description}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-3">
            Guides <span className="text-slate-400 font-normal text-sm">({guides.length})</span>
          </h2>
          <ul className="grid sm:grid-cols-2 gap-1 text-sm">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link to={`/guides/${guide.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {byCategory.map((cat) => (
          <section key={cat.id} className="mb-10">
            <h2 className="text-lg font-semibold mb-2">
              <Link to={`/${cat.slug}`} className="hover:text-blue-600 dark:hover:text-blue-400">
                {cat.name}
              </Link>
              <span className="text-slate-400 font-normal text-sm ml-2">({cat.calcs.length})</span>
            </h2>
            {cat.calcs.length > 0 ? (
              <ul className="grid sm:grid-cols-2 gap-1 text-sm">
                {cat.calcs.map((calc) => (
                  <li key={calc.id}>
                    <Link to={`/${calc.slug}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                      {calc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-400">Coming soon</p>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
