import { Helmet } from 'react-helmet-async'
import { buildPageTitle, buildCanonicalUrl, buildBreadcrumbSchema } from '@/utils/seo'
import { SITE_NAME } from '@/constants'
import type { FAQItem } from '@/types'

interface SEOHeadProps {
  title: string
  description: string
  path: string
  keywords?: string[]
  faqs?: FAQItem[]
  calculatorName?: string
  breadcrumbs?: { name: string; path: string }[]
}

export function SEOHead({
  title,
  description,
  path,
  keywords = [],
  faqs,
  calculatorName,
  breadcrumbs,
}: SEOHeadProps) {
  const pageTitle = buildPageTitle(title)
  const canonical = buildCanonicalUrl(path)
  const schemas: object[] = []

  if (breadcrumbs?.length) {
    schemas.push(buildBreadcrumbSchema(breadcrumbs))
  }
  if (faqs?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }
  if (calculatorName) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: calculatorName,
      description,
      url: canonical,
      applicationCategory: 'CalculatorApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    })
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageTitle,
      description,
      url: canonical,
      isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: buildCanonicalUrl('/') },
    })
  }

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
