import type { CalculatorContent, FAQItem, WorkedExample } from '@/types'
import { SITE_NAME } from '@/constants'

export function buildContent(
  meta: { name: string; description: string },
  partial: Partial<CalculatorContent> & Pick<CalculatorContent, 'formula' | 'faqs'>,
): CalculatorContent {
  const legacyExample = (partial as { example?: WorkedExample }).example
  const examples: WorkedExample[] = partial.examples ?? (legacyExample ? [legacyExample] : [])

  return {
    overview:
      partial.overview ??
      `${meta.name} helps you get accurate results instantly. ${meta.description} Use this free tool to plan better and make informed decisions.`,
    usageSteps: partial.usageSteps ?? [
      'Enter your values in the input fields on the left',
      'Results update automatically as you type',
      'Review the breakdown and charts below',
      'Copy, share, or download your results as needed',
    ],
    advantages: partial.advantages ?? [
      'Instant, accurate calculations with no signup required',
      'Clear breakdown of results so you understand the numbers',
      'Free to use with no ads or hidden fees',
      'Works on mobile, tablet, and desktop',
    ],
    commonMistakes: partial.commonMistakes ?? [
      'Confusing monthly and yearly values — always check the unit label',
      'Using approximate rates instead of actual bank or policy rates',
      'Forgetting to account for fees, taxes, or deductions',
    ],
    limitations: partial.limitations ?? [
      'Results are estimates based on standard formulas, not official bank or government figures',
      'May not reflect every fee, tax rule, or personal circumstance',
      'Not a substitute for qualified financial, medical, or legal advice',
    ],
    howItWorks: partial.howItWorks,
    formula: partial.formula,
    examples,
    faqs: partial.faqs,
  }
}

export function padFaqs(faqs: FAQItem[], name: string, extras: FAQItem[] = []): FAQItem[] {
  const combined = [...faqs, ...extras]
  const defaults: FAQItem[] = [
    { question: `Is the ${name} free?`, answer: `Yes, ${name} on ${SITE_NAME} is completely free with no registration required.` },
    { question: 'How accurate are the results?', answer: 'Results use standard formulas and provide reliable estimates. For official decisions, verify with your bank, employer, or tax advisor.' },
    { question: 'Can I use this on my phone?', answer: `Yes, all ${SITE_NAME} calculators are mobile-friendly and work on any device.` },
    { question: 'Are my inputs saved?', answer: 'Your inputs stay on your device. Favorites and history are stored locally in your browser.' },
    { question: 'Can I share my results?', answer: 'Yes, use the Share or Copy buttons to share results or a link with pre-filled values.' },
  ]
  const seen = new Set(combined.map((f) => f.question))
  for (const d of defaults) {
    if (combined.length >= 10) break
    if (!seen.has(d.question)) combined.push(d)
  }
  return combined.slice(0, 15)
}

export function toLegacyExample(content: CalculatorContent): WorkedExample {
  return (
    content.examples[0] ?? {
      title: 'Worked Example',
      inputs: [],
      result: { label: 'Result', value: '—' },
    }
  )
}
