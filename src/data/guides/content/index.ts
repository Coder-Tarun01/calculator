import type { GuideContentBundle } from '../types'
import { financeGuideContent } from './finance-guides'
import { healthGuideContent } from './health-guides'
import { businessTaxGuideContent } from './business-tax-guides'
import { mathEducationTimeGuideContent } from './math-education-time-guides'

export const allGuideContent: GuideContentBundle = {
  ...financeGuideContent,
  ...healthGuideContent,
  ...businessTaxGuideContent,
  ...mathEducationTimeGuideContent,
}
