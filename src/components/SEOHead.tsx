import { Helmet } from 'react-helmet-async'
import {
  buildPageTitle,
  buildCanonicalUrl,
  buildPageSchemas,
  buildHrefLangLinks,
  SEO_DEFAULTS,
  type PageSEOInput,
} from '@/utils/seo'
import { SITE_NAME } from '@/constants'

export type SEOHeadProps = PageSEOInput

export function SEOHead({
  title,
  description,
  path,
  keywords = [],
  robots = 'index, follow',
  type = 'website',
  breadcrumbs,
  faqs,
  calculator,
  content,
  lastUpdated,
  includeOrganization,
  includeSearchAction,
  itemList,
  howTo,
}: SEOHeadProps) {
  const pageTitle = buildPageTitle(title)
  const canonical = buildCanonicalUrl(path)
  const schemas = buildPageSchemas({
    title,
    description,
    path,
    breadcrumbs,
    faqs,
    calculator,
    content,
    lastUpdated,
    includeOrganization,
    includeSearchAction,
    itemList,
    howTo,
  })
  const hrefLangs = buildHrefLangLinks(path)

  return (
    <Helmet>
      <html lang={SEO_DEFAULTS.locale} />
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="author" content={SEO_DEFAULTS.author} />
      <meta name="robots" content={robots} />
      <meta name="theme-color" content={SEO_DEFAULTS.themeColor} />
      <link rel="canonical" href={canonical} />

      {hrefLangs.map((link) => (
        <link key={link.hrefLang} rel={link.rel} hrefLang={link.hrefLang} href={link.href} />
      ))}

      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={SEO_DEFAULTS.localeAlternate} />
      <meta property="og:image" content={SEO_DEFAULTS.ogImage} />
      <meta property="og:image:alt" content={`${SITE_NAME} — Free Online Calculators`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SEO_DEFAULTS.ogImage} />

      {schemas.map((schema, i) => (
        <script key={`schema-${i}`} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
