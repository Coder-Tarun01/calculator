import { SITE_NAME, SITE_URL } from '@/constants'
import type { FAQItem } from '@/types'

interface SEOProps {
  title: string
  description: string
  path: string
  keywords?: string[]
  faqs?: FAQItem[]
  calculatorName?: string
}

export function buildPageTitle(title: string): string {
  return title === SITE_NAME ? `${SITE_NAME} — Calculate Anything` : `${title} | ${SITE_NAME}`
}

export function buildCanonicalUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${clean === '/' ? '' : clean}`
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
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildCalculatorSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: buildCanonicalUrl(path),
    applicationCategory: 'CalculatorApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }
}

export function buildSEOSchemas({ description, path, faqs, calculatorName }: SEOProps) {
  const schemas: object[] = []
  if (calculatorName) {
    schemas.push(buildCalculatorSchema(calculatorName, description, path))
  }
  if (faqs?.length) {
    schemas.push(buildFAQSchema(faqs))
  }
  return schemas
}
