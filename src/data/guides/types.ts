import type { CalculatorCategory, FAQItem } from '@/types'

export interface GuideExample {
  title: string
  body: string
}

export interface GuideContent {
  introduction: string
  whatIs: string
  whyItMatters: string
  whenToUse: string
  howItWorks: string
  steps: string[]
  realLifeExamples: GuideExample[]
  commonMistakes: string[]
  tips: string[]
  faqs: FAQItem[]
  summary: string
}

export interface GuideMeta {
  slug: string
  title: string
  description: string
  calculatorId: string
  category: CalculatorCategory
  keywords: string[]
  publishedAt: string
}

export interface Guide extends GuideMeta {
  calculatorSlug: string
  calculatorName: string
  relatedCalculatorIds: string[]
  content: GuideContent
}

export type GuideContentBundle = Record<string, GuideContent>
