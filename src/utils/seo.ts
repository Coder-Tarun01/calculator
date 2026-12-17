import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, CATEGORY_LABELS, PORTFOLIO_URL, NETWORK_WEBSITES } from '@/constants'
import type { FAQItem, CalculatorMeta, CalculatorContent } from '@/types'

export const SEO_DEFAULTS = {
  author: SITE_NAME,
  locale: 'en',
  localeAlternate: 'en-IN',
  themeColor: '#2563eb',
  twitterSite: '@calcstudio',
  ogImage: `${SITE_URL}/favicon.svg`,
} as const

export interface PageSEOInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  robots?: 'index, follow' | 'noindex, follow' | 'noindex, nofollow'
  type?: 'website' | 'article'
  breadcrumbs?: { name: string; path: string }[]
  faqs?: FAQItem[]
  /** Calculator-specific */
  calculator?: CalculatorMeta
  content?: CalculatorContent
  lastUpdated?: string
  /** Guide/article pages */
  guide?: { headline: string; datePublished?: string; dateModified?: string }
  /** Category / collection pages */
  itemList?: { name: string; url: string }[]
  howTo?: { name: string; description: string; steps: string[] }
  /** Homepage */
  includeOrganization?: boolean
  includeSearchAction?: boolean
}

export function buildPageTitle(title: string): string {
  if (title === SITE_NAME) return `${SITE_NAME} — Free Online Calculators`
  return `${title} | ${SITE_NAME}`
}

export function buildCanonicalUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  const normalized = clean === '/' ? '' : clean.replace(/\/+$/, '')
  return `${SITE_URL}${normalized}`
}

export function truncateDescription(text: string, max = 160): string {
  if (text.length <= max) return text
  const trimmed = text.slice(0, max - 1)
  const lastSpace = trimmed.lastIndexOf(' ')
  return (lastSpace > 100 ? trimmed.slice(0, lastSpace) : trimmed).trim() + '…'
}

/** Unique, keyword-rich description per calculator — avoids duplicate meta across 50+ pages */
export function buildCalculatorSeoDescription(meta: CalculatorMeta): string {
  const category = CATEGORY_LABELS[meta.category]
  const base = meta.description.trim()
  const suffix = `Free ${category.toLowerCase()} tool on ${SITE_NAME}. Instant results, charts, and examples — no signup required.`
  const combined = base.endsWith('.') ? `${base} ${suffix}` : `${base}. ${suffix}`
  return truncateDescription(combined, 160)
}

export function buildCalculatorSeoTitle(meta: CalculatorMeta): string {
  return `${meta.name} — Free Online ${CATEGORY_LABELS[meta.category]} Tool`
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  }
}

export function buildFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    description: SITE_DESCRIPTION,
    sameAs: NETWORK_WEBSITES.map((site) => site.url),
    founder: {
      '@type': 'Person',
      name: 'Tarun Inti',
      url: PORTFOLIO_URL,
    },
  }
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/all-calculators?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function buildWebPageSchema(
  name: string,
  description: string,
  path: string,
  options?: { dateModified?: string; datePublished?: string },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: buildCanonicalUrl(path),
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    inLanguage: SEO_DEFAULTS.locale,
    ...(options?.dateModified && { dateModified: options.dateModified }),
    ...(options?.datePublished && { datePublished: options.datePublished }),
  }
}

export function buildWebApplicationSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: buildCanonicalUrl(path),
    applicationCategory: 'CalculatorApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: {
      '@type': 'Person',
      name: 'Tarun Inti',
      url: PORTFOLIO_URL,
    },
    creator: {
      '@type': 'Person',
      name: 'Tarun Inti',
      url: PORTFOLIO_URL,
    },
  }
}

export function buildHowToSchema(name: string, description: string, steps: string[], path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How to use ${name}`,
    description,
    step: steps.map((text, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: text.slice(0, 80),
      text,
    })),
    mainEntityOfPage: buildCanonicalUrl(path),
  }
}

export function buildItemListSchema(
  name: string,
  description: string,
  path: string,
  items: { name: string; url: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: buildCanonicalUrl(path),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        url: item.url.startsWith('http') ? item.url : buildCanonicalUrl(item.url),
      })),
    },
  }
}

export function buildArticleSchema(
  headline: string,
  description: string,
  path: string,
  dateModified?: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: buildCanonicalUrl(path),
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` },
    },
    dateModified: dateModified ?? new Date().toISOString().split('T')[0],
    inLanguage: SEO_DEFAULTS.locale,
  }
}

/** Build deduplicated JSON-LD array for a page */
export function buildPageSchemas(input: PageSEOInput): object[] {
  const schemas: object[] = []
  const pageTitle = buildPageTitle(input.title)

  if (input.includeOrganization) {
    schemas.push(buildOrganizationSchema())
  }
  if (input.includeSearchAction) {
    schemas.push(buildWebSiteSchema())
  }

  if (input.breadcrumbs?.length) {
    schemas.push(buildBreadcrumbSchema(input.breadcrumbs))
  }

  schemas.push(
    buildWebPageSchema(pageTitle, input.description, input.path, {
      dateModified: input.lastUpdated,
      datePublished: input.calculator?.addedAt?.split('T')[0],
    }),
  )

  if (input.itemList?.length) {
    schemas.push(buildItemListSchema(pageTitle, input.description, input.path, input.itemList))
  }

  if (input.howTo?.steps.length) {
    schemas.push(
      buildHowToSchema(input.howTo.name, input.howTo.description, input.howTo.steps, input.path),
    )
  }

  if (input.calculator && input.content) {
    schemas.push(
      buildWebApplicationSchema(input.calculator.name, input.description, input.path),
    )
    if (input.content.usageSteps.length > 0) {
      schemas.push(
        buildHowToSchema(
          input.calculator.name,
          input.content.overview,
          input.content.usageSteps,
          input.path,
        ),
      )
    }
    schemas.push(
      buildArticleSchema(
        `${input.calculator.name} — Guide & Formula`,
        input.content.overview,
        input.path,
        input.lastUpdated?.split('T')[0],
      ),
    )
  }

  if (input.guide) {
    schemas.push(
      buildArticleSchema(
        input.guide.headline,
        input.description,
        input.path,
        input.guide.dateModified ?? input.guide.datePublished,
      ),
    )
  }

  if (input.faqs?.length) {
    schemas.push(buildFAQSchema(input.faqs))
  }

  // Deduplicate by @type (keep first occurrence)
  const seen = new Set<string>()
  return schemas.filter((s) => {
    const type = (s as { '@type'?: string })['@type']
    if (!type) return true
    if (seen.has(type)) return false
    seen.add(type)
    return true
  })
}

/** i18n-ready: returns hreflang link descriptors for future locales */
export function buildHrefLangLinks(path: string, locales: { hreflang: string; prefix?: string }[] = []) {
  const defaultLocales: { hreflang: string; prefix?: string }[] = [
    { hreflang: 'en' },
    { hreflang: 'x-default' },
  ]
  const all = locales.length ? locales : defaultLocales
  return all.map((l) => ({
    rel: 'alternate',
    hrefLang: l.hreflang,
    href: l.prefix ? `${SITE_URL}/${l.prefix}${path}` : buildCanonicalUrl(path),
  }))
}

export function formatLastUpdated(isoDate: string): string {
  try {
    return new Date(isoDate).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return isoDate
  }
}
