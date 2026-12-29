import { Breadcrumb } from '@/components/Breadcrumb'
import { SEOHead } from '@/components/SEOHead'
import { SITE_NAME, PORTFOLIO_URL, WEB_DEV_SERVICE_URL } from '@/constants'
import { useAdmin } from '@/contexts/AdminContext'
import { STATIC_PAGE_SEO } from '@/data/seo-meta'
import { Link } from 'react-router-dom'

export function AboutPage() {
  const { networkWebsites } = useAdmin()
  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.about.title}
        description={STATIC_PAGE_SEO.about.description}
        path="/about"
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ label: 'About' }]} />
        <h1 className="text-3xl font-bold mb-6">About {SITE_NAME}</h1>
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
          <p>
            {SITE_NAME} is a premium online calculator platform designed to be the fastest, most beautiful,
            and most user-friendly calculator experience on the internet.
          </p>
          <p>
            We believe calculators should be instant, intuitive, and free from clutter. No ads, no signups,
            no friction — just accurate results when you need them.
          </p>
          <p>
            Our platform is built with a scalable architecture that makes it easy to add new calculators
            across finance, health, business, tax, education, and more — growing into a complete online utility platform.
          </p>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white pt-4">Our Mission</h2>
          <p>
            To become the most trusted calculator platform worldwide by delivering exceptional user experience,
            lightning-fast performance, and production-quality tools that work beautifully on every device.
          </p>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white pt-4">Engineering &amp; Creator</h2>
          <p>
            CalcStudio was created and architected by{' '}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener"
              title="Tarun Inti Portfolio — Full Stack Developer & UI/UX Designer"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              Tarun Inti
            </a>
            , an independent full-stack developer and software engineer. If you require specialized computational tools, dashboard architecture, or high-converting{' '}
            <a
              href={WEB_DEV_SERVICE_URL}
              target="_blank"
              rel="noopener"
              title="Professional Web Development Services in Kakinada"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              web development services in Kakinada
            </a>
            , visit the{' '}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener"
              title="Tarun Inti Portfolio"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              Tarun Inti portfolio
            </a>{' '}
            to learn more about past client projects and engineering capabilities.
          </p>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white pt-4">Our Websites &amp; Local Services</h2>
          <p>
            Beyond {SITE_NAME}, explore our official digital properties and local home appliance repair services in Kakinada:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            {networkWebsites.map((site) => (
              <li key={site.url}>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener"
                  title={site.title}
                  className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  {site.name}
                </a>{' '}
                — {site.description}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export function ContactPage() {
  const { networkWebsites } = useAdmin()
  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.contact.title}
        description={STATIC_PAGE_SEO.contact.description}
        path="/contact"
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ label: 'Contact' }]} />
        <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
          Have feedback, found a bug, or want to suggest a new calculator? We'd love to hear from you.
        </p>
        <div className="card p-6 space-y-4">
          <p className="text-sm text-slate-500">Email us at</p>
          <a href="mailto:hello@taruninti.in" className="text-lg font-medium text-blue-600 dark:text-blue-400 hover:underline">
            hello@taruninti.in
          </a>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Interested in building custom software, web tools, or enterprise platforms? Connect with{' '}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener"
              title="Tarun Inti Portfolio"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              Tarun Inti
            </a>{' '}
            or explore professional{' '}
            <a
              href={WEB_DEV_SERVICE_URL}
              target="_blank"
              rel="noopener"
              title="Web Development Services in Kakinada"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              web development services in Kakinada
            </a>
            .
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Our Websites &amp; Kakinada Services
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {networkWebsites.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener"
                    title={site.title}
                    className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                  >
                    {site.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export function PrivacyPage() {
  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.privacy.title}
        description={STATIC_PAGE_SEO.privacy.description}
        path="/privacy"
        robots="index, follow"
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Privacy', path: '/privacy' }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
          <p>Last updated: June 2026</p>
          <p>
            {SITE_NAME} respects your privacy. We do not collect personal information, require accounts,
            or use tracking cookies for advertising.
          </p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white pt-4">Local Storage</h2>
          <p>
            Favorites, calculation history, and theme preferences are stored locally in your browser.
            This data never leaves your device and is not transmitted to our servers.
          </p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white pt-4">Analytics</h2>
          <p>
            We may use privacy-friendly analytics to understand general usage patterns. No personally
            identifiable information is collected.
          </p>
        </div>
      </div>
    </>
  )
}

export function TermsPage() {
  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.terms.title}
        description={STATIC_PAGE_SEO.terms.description}
        path="/terms"
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Terms', path: '/terms' }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ label: 'Terms of Service' }]} />
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
          <p>Last updated: June 2026</p>
          <p>
            By using {SITE_NAME}, you agree to these terms. Our calculators are provided for informational
            purposes only and should not be considered financial, medical, or legal advice.
          </p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white pt-4">Disclaimer</h2>
          <p>
            Calculation results are estimates. Always consult qualified professionals for important
            financial, health, or tax decisions.
          </p>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white pt-4">Use License</h2>
          <p>
            You may use our calculators for personal and commercial purposes. Redistribution of our
            code or design requires written permission.
          </p>
        </div>
      </div>
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title={STATIC_PAGE_SEO.notFound.title}
        description={STATIC_PAGE_SEO.notFound.description}
        path="/404"
        robots={STATIC_PAGE_SEO.notFound.robots}
      />
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl font-bold text-slate-200 dark:text-slate-800 mb-4">404</h1>
        <p className="text-xl font-semibold mb-2">Page not found</p>
        <p className="text-slate-500 mb-8">The calculator or page you&apos;re looking for doesn&apos;t exist.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
            Back to Home
          </Link>
          <Link to="/all-calculators" className="inline-flex px-6 py-3 border border-slate-200 dark:border-slate-700 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            Browse Calculators
          </Link>
        </div>
      </div>
    </>
  )
}
