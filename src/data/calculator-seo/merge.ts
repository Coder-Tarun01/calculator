import type { CalculatorContent } from '@/types'

/** Deep-merge SEO bundle fields into base calculator content */
export function applySeoBundle(
  base: CalculatorContent,
  bundle: Partial<CalculatorContent> | undefined,
): CalculatorContent {
  if (!bundle) return base

  return {
    whatIs: bundle.whatIs ?? base.whatIs,
    whyUse: bundle.whyUse ?? base.whyUse,
    overview: bundle.overview ?? base.overview,
    howItWorks: bundle.howItWorks ?? base.howItWorks,
    usageSteps: bundle.usageSteps?.length ? bundle.usageSteps : base.usageSteps,
    advantages: bundle.advantages?.length ? bundle.advantages : base.advantages,
    limitations: bundle.limitations?.length ? bundle.limitations : base.limitations,
    commonMistakes: bundle.commonMistakes?.length ? bundle.commonMistakes : base.commonMistakes,
    tips: bundle.tips?.length ? bundle.tips : base.tips,
    conclusion: bundle.conclusion ?? base.conclusion,
    formula: bundle.formula ?? base.formula,
    examples: bundle.examples?.length ? bundle.examples : base.examples,
    faqs: bundle.faqs?.length ? bundle.faqs : base.faqs,
    vaddiSection: bundle.vaddiSection ?? base.vaddiSection,
  }
}
