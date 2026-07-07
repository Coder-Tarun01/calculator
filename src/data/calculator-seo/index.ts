import type { CalculatorSeoBundle } from './types'
import { financeSeoBundles } from './finance-seo'
import { healthSeoBundles } from './health-seo'
import { businessTaxSeoBundles } from './business-tax-seo'
import { mathEducationTimeSeoBundles } from './math-education-time-seo'

export type { CalculatorSeoBundle } from './types'

const CALCULATOR_SEO_BUNDLES: Record<string, CalculatorSeoBundle> = {
  ...financeSeoBundles,
  ...healthSeoBundles,
  ...businessTaxSeoBundles,
  ...mathEducationTimeSeoBundles,
}

export function getSeoBundle(calculatorId: string): CalculatorSeoBundle | undefined {
  return CALCULATOR_SEO_BUNDLES[calculatorId]
}

export { applySeoBundle } from './merge'
