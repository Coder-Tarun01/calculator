export type CalculatorCategory =
  | 'finance'
  | 'rupee-interest'
  | 'health'
  | 'business'
  | 'tax'
  | 'math'
  | 'education'
  | 'time'
  | 'developer'

export type ThemeMode = 'light' | 'dark' | 'system'

export interface FAQItem {
  question: string
  answer: string
}

export interface WorkedExample {
  title: string
  inputs: { label: string; value: string }[]
  result: { label: string; value: string }
}

export interface FormulaSection {
  title: string
  description: string
  formula: string
  variables?: { symbol: string; meaning: string }[]
}

export interface CalculatorContent {
  /** What is this calculator? (H2) — distinct from short overview if provided */
  whatIs?: string
  /** Why use this calculator? (H2) */
  whyUse?: string
  overview: string
  howItWorks?: string
  usageSteps: string[]
  advantages: string[]
  limitations?: string[]
  commonMistakes: string[]
  tips?: string[]
  conclusion?: string
  formula: FormulaSection
  examples: WorkedExample[]
  faqs: FAQItem[]
  /** Optional additive section for Indian Rupee (Vaddi) interest — does not replace primary SEO */
  vaddiSection?: {
    whatIs: string
    howItWorks: string
    formula: FormulaSection
    faqs: FAQItem[]
  }
}

export interface CalculatorMeta {
  id: string
  slug: string
  name: string
  shortName: string
  description: string
  category: CalculatorCategory
  keywords: string[]
  icon: string
  featured?: boolean
  popular?: boolean
  isNew?: boolean
  trending?: boolean
  relatedIds: string[]
  addedAt: string
}

export interface CalculatorDefinition extends CalculatorMeta {
  component: React.LazyExoticComponent<React.ComponentType<object>>
  content: CalculatorContent
  /** @deprecated use content.examples[0] */
  example: WorkedExample
  /** @deprecated use content.formula */
  formula: FormulaSection
  /** @deprecated use content.faqs */
  faqs: FAQItem[]
}

export type FieldType = 'currency' | 'percent' | 'number' | 'slider' | 'date' | 'select' | 'years'

export interface CalculatorField {
  id: string
  label: string
  type: FieldType
  defaultValue: number | string
  min?: number
  max?: number
  step?: number
  unit?: string
  hint?: string
  options?: { label: string; value: string }[]
}

export type ComputeFn = (inputs: Record<string, number | string>) => {
  results: ResultItem[]
  resultText: string
  shareParams?: Record<string, string>
  chartData?: ChartDataPoint[]
}

export interface GenericCalculatorConfig extends CalculatorMeta {
  fields: CalculatorField[]
  computeId: string
  /** Opt-in secondary ₹ Vaddi (local interest) mode — does not affect default % path */
  supportsVaddi?: boolean
}

export interface CategoryMeta {
  id: CalculatorCategory
  slug: string
  name: string
  description: string
  icon: string
}

export interface HistoryEntry {
  id: string
  calculatorId: string
  calculatorName: string
  calculatorSlug: string
  inputs: Record<string, string>
  results: Record<string, string>
  timestamp: number
}

export interface ResultItem {
  label: string
  value: string
  highlight?: boolean
  sublabel?: string
}

export interface ChartDataPoint {
  name: string
  value: number
  color?: string
}

export interface CompareScenario {
  id: string
  label: string
  inputs: Record<string, number>
}

export interface UsageStats {
  calculatorId: string
  count: number
  lastUsed: number
}

export interface FeedbackEntry {
  calculatorId: string
  helpful: boolean
  comment?: string
  timestamp: number
}

export interface SearchHistoryEntry {
  query: string
  timestamp: number
}
