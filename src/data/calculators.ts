import { lazy } from 'react'
import type { CalculatorDefinition, CalculatorMeta } from '@/types'
import { buildContent, padFaqs, toLegacyExample } from '@/data/content-helpers'
import { applySeoBundle, getSeoBundle } from '@/data/calculator-seo'
import { attachVaddiSection } from '@/data/calculator-seo/vaddi-section'
import { genericConfigs } from '@/data/generic-configs'
import { supportsVaddi } from '@/data/vaddi-eligible'
import { RUPEE_INTEREST_KEYWORDS } from '@/data/seo-meta'

const GenericCalculator = lazy(() => import('@/calculators/GenericCalculator'))

function makeGenericEntry(config: (typeof genericConfigs)[number]): CalculatorDefinition {
  const baseContent = buildContent(config, {
    formula: {
      title: `${config.name} Formula`,
      description: `Standard calculation used by ${config.name}.`,
      formula: 'Industry-standard formula applied to your inputs.',
    },
    faqs: padFaqs(
      [
        { question: `What is ${config.name}?`, answer: config.description },
        { question: `How do I use ${config.name}?`, answer: 'Enter values in the fields — results update instantly.' },
      ],
      config.name,
    ),
    examples: [
      {
        title: 'Example',
        inputs: config.fields.slice(0, 3).map((f) => ({ label: f.label, value: String(f.defaultValue) })),
        result: { label: 'Result', value: 'Use calculator above' },
      },
    ],
  })
  const content = attachVaddiSection(applySeoBundle(baseContent, getSeoBundle(config.id)), config.id)
  return {
    ...config,
    component: GenericCalculator,
    content,
    faqs: content.faqs,
    formula: content.formula,
    example: toLegacyExample(content),
  }
}

function custom(
  meta: CalculatorMeta,
  component: CalculatorDefinition['component'],
  contentPartial: Parameters<typeof buildContent>[1],
): CalculatorDefinition {
  const baseContent = buildContent(meta, contentPartial)
  const content = attachVaddiSection(applySeoBundle(baseContent, getSeoBundle(meta.id)), meta.id)
  return {
    ...meta,
    component,
    content,
    faqs: content.faqs,
    formula: content.formula,
    example: toLegacyExample(content),
  }
}

const customDefinitions: CalculatorDefinition[] = [
  custom(
    {
      id: 'emi', slug: 'emi-calculator', name: 'EMI Calculator', shortName: 'EMI',
      description: 'Calculate monthly EMI for home loans, car loans, and personal loans with payment breakdown charts.',
      category: 'finance', keywords: ['emi calculator', 'loan emi', 'home loan', 'monthly payment'],
      icon: 'Landmark', featured: true, popular: true, trending: true,
      relatedIds: ['home-loan', 'loan', 'sip', 'personal-loan'], addedAt: '2024-01-01T00:00:00.000Z',
    },
    lazy(() => import('@/calculators/EmiCalculator')),
    {
      overview: 'EMI Calculator computes your fixed monthly loan payment including principal and interest. Essential before taking a home loan, car loan, or personal loan.',
      usageSteps: ['Enter loan amount', 'Set annual interest rate', 'Choose loan tenure in years', 'View EMI, total interest, and payment breakdown'],
      advantages: ['Plan monthly budget before borrowing', 'Compare how rate and tenure affect total cost', 'Visualize principal vs interest split'],
      commonMistakes: ['Using annual EMI instead of monthly', 'Ignoring processing fees and insurance', 'Not comparing prepayment benefits'],
      formula: { title: 'EMI Formula', description: 'Standard reducing-balance EMI formula.', formula: 'EMI = P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)', variables: [{ symbol: 'P', meaning: 'Principal' }, { symbol: 'r', meaning: 'Monthly interest rate' }, { symbol: 'n', meaning: 'Months' }] },
      faqs: padFaqs([
        { question: 'What is EMI?', answer: 'Equated Monthly Installment — a fixed monthly payment covering principal and interest.' },
        { question: 'How is EMI calculated?', answer: 'Using the reducing balance method with monthly compounding.' },
        { question: 'Can I repay early?', answer: 'Yes, prepayment reduces total interest. Some lenders charge a penalty.' },
      ], 'EMI Calculator'),
      examples: [
        { title: 'Home Loan', inputs: [{ label: 'Amount', value: '₹10,00,000' }, { label: 'Rate', value: '8.5%' }, { label: 'Tenure', value: '20 Years' }], result: { label: 'EMI', value: '₹8,678' } },
        { title: 'Car Loan', inputs: [{ label: 'Amount', value: '₹5,00,000' }, { label: 'Rate', value: '9%' }, { label: 'Tenure', value: '5 Years' }], result: { label: 'EMI', value: '₹10,377' } },
      ],
    },
  ),
  custom(
    { id: 'sip', slug: 'sip-calculator', name: 'SIP Calculator', shortName: 'SIP', description: 'Plan mutual fund SIP investments with projected returns and growth charts.', category: 'finance', keywords: ['sip calculator', 'mutual fund', 'systematic investment'], icon: 'TrendingUp', featured: true, popular: true, relatedIds: ['compound-interest', 'retirement', 'fd', 'emi', 'step-up-sip'], addedAt: '2024-02-01T00:00:00.000Z' },
    lazy(() => import('@/calculators/SipCalculator')),
    { overview: 'SIP Calculator projects wealth from regular mutual fund investments using compound growth.', usageSteps: ['Enter monthly investment', 'Set expected annual return', 'Choose investment period', 'Review total value and returns'], advantages: ['See power of compounding', 'Plan financial goals', 'Compare different return scenarios'], commonMistakes: ['Assuming guaranteed returns', 'Ignoring exit load and taxes', 'Stopping SIP during market dips'], formula: { title: 'SIP Formula', description: 'Future value of monthly investments.', formula: 'FV = P × [(1 + r)ⁿ − 1] / r × (1 + r)' }, faqs: padFaqs([{ question: 'What is SIP?', answer: 'Systematic Investment Plan — investing a fixed sum regularly in mutual funds.' }], 'SIP Calculator'), examples: [{ title: '10-Year SIP', inputs: [{ label: 'Monthly', value: '₹10,000' }, { label: 'Return', value: '12%' }, { label: 'Years', value: '10' }], result: { label: 'Total', value: '₹23,00,387' } }] },
  ),
  custom(
    { id: 'gst', slug: 'gst-calculator', name: 'GST Calculator', shortName: 'GST', description: 'Calculate GST inclusive and exclusive amounts for all standard Indian GST rates.', category: 'tax', keywords: ['gst calculator', 'goods and services tax', 'gst inclusive'], icon: 'Receipt', popular: true, relatedIds: ['sales-tax', 'discount', 'profit-margin', 'salary'], addedAt: '2024-03-01T00:00:00.000Z' },
    lazy(() => import('@/calculators/GstCalculator')),
    { overview: 'GST Calculator helps businesses and consumers compute tax on goods and services at 5%, 12%, 18%, or 28% rates.', usageSteps: ['Enter amount', 'Select GST rate', 'Choose inclusive or exclusive', 'View base, GST, and total'], advantages: ['Quick invoicing calculations', 'Verify bills and receipts', 'Support all standard GST slabs'], commonMistakes: ['Mixing inclusive and exclusive pricing', 'Wrong GST slab for product category', 'Forgetting CGST/SGST split for inter-state'], formula: { title: 'GST Formula', description: 'Exclusive adds tax; inclusive extracts it.', formula: 'GST = Base × Rate/100' }, faqs: padFaqs([{ question: 'What is GST?', answer: 'Goods and Services Tax — unified indirect tax in India.' }], 'GST Calculator'), examples: [{ title: '18% Exclusive', inputs: [{ label: 'Amount', value: '₹10,000' }, { label: 'Rate', value: '18%' }], result: { label: 'Total', value: '₹11,800' } }] },
  ),
  custom(
    { id: 'bmi', slug: 'bmi-calculator', name: 'BMI Calculator', shortName: 'BMI', description: 'Calculate Body Mass Index and find your weight category with visual charts.', category: 'health', keywords: ['bmi calculator', 'body mass index', 'weight calculator'], icon: 'Heart', popular: true, trending: true, relatedIds: ['bmr', 'healthy-weight', 'calories', 'body-fat'], addedAt: '2024-04-01T00:00:00.000Z' },
    lazy(() => import('@/calculators/BmiCalculator')),
    { overview: 'BMI Calculator estimates body fat based on height and weight. A screening tool for underweight, normal, overweight, and obese categories.', usageSteps: ['Enter weight in kg', 'Enter height in cm', 'View BMI and category instantly'], advantages: ['Quick health screening', 'Track fitness progress', 'Set realistic weight goals'], commonMistakes: ['BMI is inaccurate for athletes with high muscle mass', 'Using wrong units (lbs vs kg)', 'Ignoring waist circumference and body composition'], formula: { title: 'BMI Formula', description: 'Weight divided by height squared.', formula: 'BMI = weight (kg) / height (m)²' }, faqs: padFaqs([{ question: 'What is a healthy BMI?', answer: '18.5 to 24.9 is considered normal for most adults.' }], 'BMI Calculator'), examples: [{ title: 'Average Adult', inputs: [{ label: 'Weight', value: '70 kg' }, { label: 'Height', value: '175 cm' }], result: { label: 'BMI', value: '22.9 (Normal)' } }] },
  ),
  custom(
    { id: 'salary', slug: 'salary-calculator', name: 'Salary Calculator', shortName: 'Salary', description: 'Calculate in-hand salary from CTC with basic, HRA, PF, and deduction breakdown.', category: 'business', keywords: ['salary calculator', 'ctc to in hand', 'take home salary', 'employee salary'], icon: 'Wallet', popular: true, relatedIds: ['employee-salary', 'hra', 'emi', 'sip'], addedAt: '2024-05-01T00:00:00.000Z' },
    lazy(() => import('@/calculators/SalaryCalculator')),
    { overview: 'Salary Calculator converts annual CTC to monthly in-hand pay by breaking down basic, HRA, PF, and standard deductions.', usageSteps: ['Enter annual CTC', 'Set basic salary percentage', 'Set HRA percentage of basic', 'View monthly in-hand salary'], advantages: ['Evaluate job offers accurately', 'Plan monthly expenses', 'Understand salary structure'], commonMistakes: ['Confusing CTC with gross or net salary', 'Ignoring variable pay and bonuses', 'Not accounting for income tax (TDS)'], formula: { title: 'Salary Breakdown', description: 'In-hand = CTC minus annual deductions, divided by 12.', formula: 'In-hand = (CTC − Deductions × 12) / 12' }, faqs: padFaqs([{ question: 'What is CTC?', answer: 'Cost to Company — total annual compensation including benefits.' }], 'Salary Calculator'), examples: [{ title: '₹12L CTC', inputs: [{ label: 'CTC', value: '₹12,00,000' }, { label: 'Basic', value: '40%' }], result: { label: 'In-Hand', value: '₹89,600/mo' } }] },
  ),
  custom(
    { id: 'percentage', slug: 'percentage-calculator', name: 'Percentage Calculator', shortName: '%', description: 'Calculate percentages — find % of a number, percentage change, or what percent one number is of another.', category: 'math', keywords: ['percentage calculator', 'percent of', 'percentage change'], icon: 'Percent', popular: true, isNew: true, relatedIds: ['discount', 'marks-percentage', 'ratio', 'gst'], addedAt: '2026-03-01T00:00:00.000Z' },
    lazy(() => import('@/calculators/PercentageCalculator')),
    { overview: 'Percentage Calculator handles everyday percent math — discounts, marks, tips, and growth rates.', usageSteps: ['Choose calculation type', 'Enter values', 'View instant result'], advantages: ['No manual math needed', 'Three calculation modes', 'Perfect for shopping and exams'], commonMistakes: ['Adding percentages incorrectly (10% + 20% ≠ 30% of original in all contexts)', 'Confusing percentage increase with percentage points'], formula: { title: 'Percentage Formulas', description: 'Core percent operations.', formula: 'X% of Y = (X/100) × Y' }, faqs: padFaqs([{ question: 'How to find X% of a number?', answer: 'Multiply the number by X and divide by 100.' }], 'Percentage Calculator'), examples: [{ title: '15% of 500', inputs: [{ label: 'Value', value: '500' }, { label: '%', value: '15' }], result: { label: 'Result', value: '75' } }] },
  ),
  custom(
    { id: 'age', slug: 'age-calculator', name: 'Age Calculator', shortName: 'Age', description: 'Calculate exact age in years, months, and days from date of birth.', category: 'time', keywords: ['age calculator', 'how old am i', 'date of birth'], icon: 'Calendar', popular: true, relatedIds: ['date-difference', 'time-duration', 'retirement'], addedAt: '2024-06-01T00:00:00.000Z' },
    lazy(() => import('@/calculators/AgeCalculator')),
    { overview: 'Age Calculator gives precise age on any date — years, months, days, and total days lived.', usageSteps: ['Enter date of birth', 'Select target date', 'View detailed age breakdown'], advantages: ['Precise to the day', 'Works for any date', 'Great for forms and milestones'], commonMistakes: ['Date format confusion', 'Ignoring leap years in manual calculation'], formula: { title: 'Age Formula', description: 'Calendar difference between two dates.', formula: 'Age = Target Date − Birth Date' }, faqs: padFaqs([{ question: 'Can I calculate future age?', answer: 'Yes, set any target date.' }], 'Age Calculator'), examples: [{ title: 'Current Age', inputs: [{ label: 'DOB', value: '15 Jan 1990' }, { label: 'On', value: '26 Jun 2026' }], result: { label: 'Age', value: '36y 5m 11d' } }] },
  ),
  custom(
    {
      id: 'stock-average',
      slug: 'stock-average-calculator',
      name: 'Stock Average Calculator',
      shortName: 'Stock Avg',
      description:
        'Calculate weighted average buy price when you purchase the same stock at different prices — essential for averaging down.',
      category: 'finance',
      keywords: [
        'stock average calculator',
        'average stock price',
        'share average price',
        'stock averaging',
        'weighted average price',
      ],
      icon: 'LineChart',
      relatedIds: ['roi', 'cagr', 'sip', 'compound-interest'],
      addedAt: '2026-07-03T00:00:00.000Z',
      popular: true,
      isNew: true,
    },
    lazy(() => import('@/calculators/StockAverageCalculator')),
    {
      overview:
        'Stock Average Calculator finds your weighted average buy price across multiple purchases of the same stock.',
      usageSteps: [
        'Enter shares and price per share for each purchase',
        'Add more purchases if needed',
        'View average buy price and total investment instantly',
      ],
      advantages: [
        'Track average cost after averaging down',
        'Add unlimited purchases in one view',
        'See total shares and investment at a glance',
      ],
      commonMistakes: [
        'Including lots with zero quantity in the average',
        'Mixing prices from different stocks',
        'Forgetting brokerage and taxes in cost basis',
      ],
      formula: {
        title: 'Weighted Average Price',
        description: 'Total cost divided by total shares across all purchases.',
        formula: 'Average = Σ(Shares × Price) / Σ(Shares)',
      },
      faqs: padFaqs(
        [{ question: 'What is stock average price?', answer: 'The weighted mean of all your buy prices, weighted by shares purchased.' }],
        'Stock Average Calculator',
      ),
      examples: [
        {
          title: 'Two purchases',
          inputs: [
            { label: 'Purchase 1', value: '100 @ ₹250' },
            { label: 'Purchase 2', value: '50 @ ₹200' },
          ],
          result: { label: 'Average Price', value: '₹233.33' },
        },
      ],
    },
  ),
]

const genericDefinitions = genericConfigs
  .filter((config) => config.id !== 'stock-average')
  .map(makeGenericEntry)

/** Additive keyword boost for Vaddi discovery — does not change titles, descriptions, or routes */
function withVaddiKeywords<T extends { id: string; keywords: string[] }>(entry: T): T {
  if (!supportsVaddi(entry.id)) return entry
  const extras = [
    'vaddi calculator',
    'rupee interest',
    '₹ interest',
    ...RUPEE_INTEREST_KEYWORDS.slice(0, 4),
  ]
  const seen = new Set(entry.keywords.map((k) => k.toLowerCase()))
  const merged = [...entry.keywords]
  for (const k of extras) {
    if (!seen.has(k.toLowerCase())) {
      merged.push(k)
      seen.add(k.toLowerCase())
    }
  }
  return { ...entry, keywords: merged }
}

export const calculatorRegistry: CalculatorDefinition[] = [
  ...customDefinitions,
  ...genericDefinitions,
].map(withVaddiKeywords)

export const calculators: CalculatorMeta[] = calculatorRegistry.map(
  ({ component: _c, content: _co, faqs: _f, formula: _fo, example: _e, ...meta }) => meta,
)

export function getCalculatorBySlug(slug: string) {
  return calculatorRegistry.find((c) => c.slug === slug)
}

export function getCalculatorById(id: string) {
  return calculators.find((c) => c.id === id)
}

export function calculatorBelongsToCategory(calc: CalculatorMeta, category: string): boolean {
  // Collection category: Vaddi-eligible tools stay in Finance for SEO, but also list here
  if (category === 'rupee-interest') return supportsVaddi(calc.id)
  return calc.category === category
}

export function getCalculatorsByCategory(category: string) {
  return calculators.filter((c) => calculatorBelongsToCategory(c, category))
}

export function getRelatedCalculators(meta: CalculatorMeta, limit = 6): CalculatorMeta[] {
  const byId = new Map(calculators.map((c) => [c.id, c]))
  const related = meta.relatedIds.map((id) => byId.get(id)).filter((c): c is CalculatorMeta => !!c)
  if (related.length >= limit) return related.slice(0, limit)
  const sameCategory = calculators.filter((c) => c.category === meta.category && c.id !== meta.id && !meta.relatedIds.includes(c.id))
  return [...related, ...sameCategory].slice(0, limit)
}

export function getRecentlyAdded(limit = 8): CalculatorMeta[] {
  return [...calculators].sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()).slice(0, limit)
}

export function getTrending(): CalculatorMeta[] {
  const trending = calculators.filter((c) => c.trending)
  return trending.length > 0 ? trending : calculators.filter((c) => c.popular).slice(0, 6)
}

export function searchCalculators(query: string, category?: string): CalculatorMeta[] {
  const q = query.trim().toLowerCase()
  let pool = category ? calculators.filter((c) => calculatorBelongsToCategory(c, category)) : calculators
  if (!q) return pool
  return pool.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.shortName.toLowerCase().includes(q) ||
      c.keywords.some((k) => k.toLowerCase().includes(q)) ||
      c.description.toLowerCase().includes(q),
  )
}
