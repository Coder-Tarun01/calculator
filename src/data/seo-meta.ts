import type { CalculatorCategory, FAQItem, FormulaSection, WorkedExample } from '@/types'
import { CATEGORY_LABELS } from '@/constants'

export interface CategorySEO {
  title: string
  description: string
  introduction: string
  audience: string
  faqs: FAQItem[]
  /** Target keywords for meta (optional for legacy categories) */
  keywords?: string[]
  /** Long-form SEO body — rendered on category page only when present */
  whatIs?: string
  whyUse?: string
  howItWorks?: string
  howToSteps?: string[]
  formula?: FormulaSection
  examples?: WorkedExample[]
  tips?: string[]
  conclusion?: string
}

/** Shared keyword cluster for ₹ Vaddi / rupee-interest discovery (also appended to eligible tools) */
export const RUPEE_INTEREST_KEYWORDS = [
  'vaddi calculator',
  'rupee interest calculator',
  '₹ interest calculator',
  'vaddi interest calculator india',
  'local interest calculator',
  'village interest calculator',
  'rupees per 100 interest',
  '₹ per ₹100 interest',
  'vaddi to percentage',
  'simple vaddi calculator',
]

export function getCategoryKeywords(category: CalculatorCategory, seo: CategorySEO): string[] {
  if (seo.keywords?.length) return [...seo.keywords]
  return [seo.title.toLowerCase(), `${category} calculator`, 'free calculator']
}

export const CATEGORY_SEO: Record<CalculatorCategory, CategorySEO> = {
  finance: {
    title: 'Finance Calculators',
    description:
      'Free finance calculators for EMI, SIP, loans, FD, compound interest, retirement, and investments. Instant, accurate results with charts.',
    introduction:
      'Plan your financial future with CalcStudio\'s finance calculators. From home loan EMI to SIP returns and fixed deposits, get instant estimates using standard formulas trusted by banks and advisors.',
    audience:
      'Home buyers, investors, salaried professionals, business owners, and anyone comparing loans or planning savings.',
    faqs: [
      { question: 'Are these finance calculators accurate?', answer: 'Yes. We use industry-standard formulas. Results are estimates — verify final figures with your bank or financial advisor.' },
      { question: 'Do I need to sign up?', answer: 'No. All finance calculators are free with no registration.' },
      { question: 'Which finance calculator should I use first?', answer: 'For loans, start with the EMI Calculator. For investments, try the SIP or Compound Interest Calculator.' },
    ],
  },
  'rupee-interest': {
    title: 'Vaddi Calculator — Rupee Interest (₹) Tools',
    description:
      'Free Vaddi calculator & rupee interest tools for India. Convert ₹ per ₹100 quotes to total interest and compare with bank % p.a. EMI, loan, FD & more.',
    keywords: [
      ...RUPEE_INTEREST_KEYWORDS,
      'vaddi calculator online free',
      'emi vaddi calculator',
      'loan vaddi calculator',
      'gold loan vaddi',
      'monthly vaddi calculator',
      'yearly vaddi calculator',
    ],
    introduction:
      'Looking for a free Vaddi calculator or rupee interest calculator online? CalcStudio’s Rupee Interest category collects every tool that supports Indian ₹ Vaddi quotes — interest stated as rupees per ₹100 of principal (monthly or yearly) — alongside standard bank-style % per annum modes. Use these calculators when a local lender, gold loan desk, or informal agreement quotes “₹2 per hundred” instead of (or next to) a formal interest rate.',
    audience:
      'Borrowers comparing local or village interest quotes, families evaluating gold-loan and informal lending terms, small traders checking ₹-per-hundred costs, and anyone who needs to convert Vaddi into clear totals and an approximate % p.a. for comparison.',
    whatIs: `Vaddi (also called local interest, village interest, or rupee interest) is a traditional Indian way of quoting the cost of borrowing. Instead of “8.5% per annum,” a lender may say “₹2 per ₹100 per month” or “₹24 per ₹100 per year.” That means for every hundred rupees of principal, a fixed number of rupees is charged for the stated period.

CalcStudio’s free Vaddi calculator mode turns that quote into monthly interest, total interest over your tenure, total amount payable, and a rough equivalent % p.a. so you can compare with bank or NBFC offers. It does not replace formal EMI math — each tool still defaults to the standard % per annum calculator. Switch to the ₹ Vaddi tab only when your quote is in rupees per hundred.`,
    whyUse: `Local quotes are easy to say but hard to compare with bank rates without math. A rupee interest calculator helps you:

• See total interest in rupees before you agree to a loan or advance
• Compare monthly vs yearly Vaddi quotes on the same principal
• Check whether a “cheap sounding” ₹-per-hundred rate is actually expensive vs % p.a.
• Plan tenure and principal with transparent simple-interest Vaddi assumptions

All tools are free, need no signup, and work on mobile — so you can check numbers while talking to a lender.`,
    howItWorks: `1. Open any calculator in this category (EMI, Loan, Home Loan, Personal Loan, Car Loan, Mortgage, Simple Interest, Compound Interest, or FD).
2. Keep the default “% per annum” tab for bank-style quotes.
3. Switch to “₹ Vaddi” when the lender quotes rupees per ₹100.
4. Enter principal, Vaddi rupees, monthly or yearly period, and tenure.
5. Review monthly interest, total interest, total payable, and approximate equivalent % p.a.

Vaddi on CalcStudio uses simple interest on principal for the quoted rupee rate. Always confirm whether your agreement adds fees, compounds differently, or uses a different custom.`,
    howToSteps: [
      'Choose the calculator that matches your loan or deposit (EMI for installments, Simple Interest for flat Vaddi, FD to compare deposit quotes).',
      'Select the ₹ Vaddi interest mode on the calculator.',
      'Enter the principal amount and tenure in months or years.',
      'Enter the Vaddi quote as rupees per ₹100 and choose monthly or yearly period.',
      'Read total interest and compare the approximate % p.a. with any bank offer you have.',
    ],
    formula: {
      title: 'Vaddi (Rupee Interest) Formula',
      description:
        'Simple interest using a local ₹-per-₹100 quote. Monthly interest scales with principal; total interest multiplies by tenure in months.',
      formula:
        'Monthly Interest = (Principal ÷ 100) × Vaddi ₹  |  Total Interest = Monthly Interest × Months  |  Total Payable = Principal + Total Interest',
      variables: [
        { symbol: 'Principal', meaning: 'Amount borrowed, lent, or deposited' },
        { symbol: 'Vaddi ₹', meaning: 'Rupees charged per ₹100 for the quoted period (month or year)' },
        { symbol: 'Months', meaning: 'Full tenure converted to months' },
      ],
    },
    examples: [
      {
        title: '₹2 per ₹100 per month on ₹1,00,000 for 12 months',
        inputs: [
          { label: 'Principal', value: '₹1,00,000' },
          { label: 'Vaddi', value: '₹2 per ₹100 / month' },
          { label: 'Tenure', value: '12 months' },
        ],
        result: {
          label: 'Total interest (simple Vaddi)',
          value: '₹24,000 (₹2,000 × 12); total payable ₹1,24,000',
        },
      },
      {
        title: 'Compare with a bank % p.a. quote',
        inputs: [
          { label: 'Local quote', value: '₹2 / ₹100 / month' },
          { label: 'Bank quote', value: '12% p.a. reducing EMI' },
        ],
        result: {
          label: 'What to do',
          value:
            'Run Vaddi on the ₹ tab and bank EMI on the % tab — do not mix inputs on one formula. Use equivalent % only as a rough check.',
        },
      },
    ],
    tips: [
      'Ask whether Vaddi is monthly or yearly — the same “₹2” means very different annual cost.',
      'Use % p.a. mode for bank and NBFC sanction letters; use ₹ Vaddi only for local-style quotes.',
      'Watch for processing fees, insurance, or compounding that Vaddi simple math may not include.',
      'Shorter tenure reduces total Vaddi interest when the quote is flat on principal.',
      'Save or share results so you can compare two lender offers side by side.',
    ],
    conclusion: `A free online Vaddi calculator helps you turn “rupees per hundred” language into clear totals before you borrow or lend. Browse the tools below, switch to ₹ Vaddi when needed, and keep bank EMI calculations on the % per annum tab. For a deeper walkthrough, read our Vaddi & rupee interest guide on CalcStudio.`,
    faqs: [
      {
        question: 'What is a Vaddi calculator?',
        answer:
          'A Vaddi calculator converts Indian local interest quotes (rupees per ₹100 of principal per month or year) into monthly interest, total interest, and total payable. CalcStudio also shows an approximate equivalent % p.a. for comparison with bank rates.',
      },
      {
        question: 'What is Vaddi or rupee interest?',
        answer:
          'Vaddi quotes interest as rupees per ₹100 of principal for a stated period — common in local lending and some gold-loan style agreements. It is different from bank reducing-balance % per annum EMI.',
      },
      {
        question: 'How do I convert Vaddi to percentage?',
        answer:
          'Use CalcStudio’s ₹ Vaddi mode: enter principal, ₹ per ₹100, period, and tenure. The results include an approximate equivalent % p.a. for rough comparison. Exact bank EMI still requires the % per annum calculator.',
      },
      {
        question: 'Is Vaddi the same as simple interest?',
        answer:
          'Vaddi is often applied like simple interest on principal using a rupee quote. CalcStudio’s Vaddi mode follows that simple model. Always confirm your agreement’s compounding and fees.',
      },
      {
        question: 'Does this replace bank EMI calculations?',
        answer:
          'No. Keep the % per annum tab for bank and NBFC offers. Use ₹ Vaddi only when the quote is given in rupees per hundred.',
      },
      {
        question: 'Which calculators support rupee interest / Vaddi?',
        answer:
          'EMI, Loan, Home Loan, Personal Loan, Car Loan, Mortgage, Simple Interest, Compound Interest, and FD — all listed on this page with an optional ₹ Vaddi tab.',
      },
      {
        question: 'Is the Vaddi calculator free?',
        answer:
          'Yes. Every CalcStudio Vaddi and finance calculator is free, with no registration and no ads.',
      },
    ],
  },
  health: {
    title: 'Health Calculators',
    description:
      'Free health calculators for BMI, BMR, calories, body fat, water intake, and pregnancy dates. Track wellness with science-based tools.',
    introduction:
      'Understand your body better with health calculators based on established medical and fitness formulas. Use them for personal awareness — not as a substitute for professional medical advice.',
    audience: 'Fitness enthusiasts, dieters, expectant parents, and anyone monitoring weight or daily nutrition.',
    faqs: [
      { question: 'Can I use BMI for medical diagnosis?', answer: 'No. BMI is a screening tool. Consult a doctor for health assessments.' },
      { question: 'Are calorie estimates exact?', answer: 'They are approximations based on standard formulas. Individual metabolism varies.' },
    ],
  },
  business: {
    title: 'Business Calculators',
    description:
      'Free business calculators for salary, profit margin, discount, commission, markup, and HRA. Essential tools for entrepreneurs and employees.',
    introduction:
      'Run your business smarter with calculators for pricing, payroll, and margins. Whether you\'re setting discounts or estimating take-home pay, get clear numbers instantly.',
    audience: 'Entrepreneurs, retailers, HR professionals, freelancers, and employees evaluating offers.',
    faqs: [
      { question: 'Are salary calculations exact?', answer: 'They provide estimates based on common structures. Actual pay depends on your company\'s policy and taxes.' },
    ],
  },
  tax: {
    title: 'Tax Calculators',
    description:
      'Free tax calculators including GST for inclusive and exclusive pricing. Simplify invoicing and bill verification for Indian businesses.',
    introduction:
      'Calculate GST and tax amounts quickly for invoices, purchases, and business accounting. Supports all standard Indian GST slabs.',
    audience: 'Shop owners, freelancers, accountants, and consumers verifying bills.',
    faqs: [
      { question: 'Does this replace professional tax advice?', answer: 'No. Use these for estimates. Consult a CA for filing and compliance.' },
    ],
  },
  math: {
    title: 'Math Calculators',
    description:
      'Free math calculators for percentage, average, ratio, fraction, GPA, and CGPA. Solve everyday and academic math problems instantly.',
    introduction:
      'From percentage discounts to GPA conversions, handle common math tasks without manual errors. Ideal for students, shoppers, and professionals.',
    audience: 'Students, teachers, shoppers, and anyone who needs quick math answers.',
    faqs: [
      { question: 'Can I use these for exams?', answer: 'They help you learn and verify answers. Follow your institution\'s exam rules for calculator use.' },
    ],
  },
  education: {
    title: 'Education Calculators',
    description:
      'Free education calculators for attendance, grades, and marks percentage. Track academic progress with ease.',
    introduction:
      'Stay on top of attendance requirements and grade calculations. Useful for students and educators managing academic records.',
    audience: 'Students, parents, and teachers tracking attendance and grades.',
    faqs: [
      { question: 'Do schools use the same grading scale?', answer: 'Grading varies by institution. Adjust inputs to match your school\'s system.' },
    ],
  },
  time: {
    title: 'Time Calculators',
    description:
      'Free time calculators for age, date difference, and duration. Calculate exact ages and intervals between any two dates.',
    introduction:
      'Find your exact age, days between dates, or time durations for planning, documentation, and personal milestones.',
    audience: 'Anyone filling forms, planning events, or calculating age for official purposes.',
    faqs: [
      { question: 'How precise is the age calculator?', answer: 'It accounts for leap years and varying month lengths for day-accurate results.' },
    ],
  },
  developer: {
    title: 'Developer Tools',
    description:
      'Developer utility calculators and converters. More tools coming soon to CalcStudio.',
    introduction:
      'CalcStudio is expanding into developer utilities. Check back for encoding, conversion, and formatting tools.',
    audience: 'Software developers and technical professionals.',
    faqs: [
      { question: 'When will developer tools launch?', answer: 'We are adding new calculators regularly. Follow our updates or suggest tools via Contact.' },
    ],
  },
}

export const STATIC_PAGE_SEO = {
  home: {
    title: 'CalcStudio',
    description:
      'CalcStudio — 50+ free online calculators for finance, health, tax, math, and business. Instant EMI, SIP, GST, BMI results with charts. Includes free Vaddi / rupee interest tools. No ads, no signup.',
    keywords: [
      'online calculator',
      'free calculator',
      'emi calculator',
      'finance calculator',
      'gst calculator',
      'vaddi calculator',
      'rupee interest calculator',
    ],
  },
  allCalculators: {
    title: 'All Calculators',
    description:
      'Browse all 50+ free CalcStudio calculators — finance, rupee interest (Vaddi), health, business, tax, math, education, and time tools with instant results.',
  },
  sitemap: {
    title: 'Sitemap',
    description: 'HTML sitemap of all CalcStudio pages, calculator categories, and tools for easy navigation.',
    robots: 'index, follow' as const,
  },
  about: {
    title: 'About CalcStudio',
    description:
      'CalcStudio is a free calculator platform with 50+ tools for finance, health, tax, and more. Fast, accurate, private, and ad-free.',
  },
  contact: {
    title: 'Contact',
    description: 'Contact the CalcStudio team for feedback, bug reports, or calculator suggestions.',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'How CalcStudio handles your data. Local storage only, no accounts, privacy-first design.',
  },
  terms: {
    title: 'Terms of Service',
    description: 'Terms of use for CalcStudio calculators. Informational estimates only — not professional advice.',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you requested does not exist. Browse CalcStudio calculators or return home.',
    robots: 'noindex, follow' as const,
  },
  serverError: {
    title: 'Something Went Wrong',
    description: 'An unexpected error occurred. Please try again or return to CalcStudio home.',
    robots: 'noindex, follow' as const,
  },
} as const

export const HOME_FAQS = [
  { question: 'Are CalcStudio calculators free?', answer: 'Yes. Every calculator is free with no hidden charges, subscriptions, or ads.' },
  { question: 'Do I need to create an account?', answer: 'No account is required. Favorites and history are stored locally in your browser.' },
  { question: 'How accurate are the calculations?', answer: 'We use industry-standard formulas. Results are reliable estimates — verify final figures with your bank, employer, or advisor when needed.' },
  { question: 'Can I use CalcStudio on mobile?', answer: 'Yes. CalcStudio is mobile-first and works on phones, tablets, and desktops.' },
  { question: 'Is my data private?', answer: 'Your inputs stay on your device. We do not require login and do not sell personal data.' },
  { question: 'Can I share calculator results?', answer: 'Yes. Use Copy, Share, or PDF export on supported calculators to save or send your results.' },
  { question: 'How many calculators does CalcStudio offer?', answer: 'CalcStudio offers 50+ calculators across finance, health, business, tax, math, education, and time categories — including tools with optional ₹ Vaddi (rupee interest) mode.' },
  { question: 'How do I find a specific calculator?', answer: 'Use the search bar on the homepage or browse by category. You can also view the full list on the All Calculators page.' },
  {
    question: 'Do you have a Vaddi or rupee interest calculator?',
    answer:
      'Yes. Open the Rupee Interest category for EMI, loan, FD, and interest tools with an optional ₹ Vaddi tab — convert rupees-per-₹100 quotes into total interest and compare with bank % p.a.',
  },
] as const

export function getCategorySeoTitle(category: CalculatorCategory): string {
  if (category === 'rupee-interest') {
    return CATEGORY_SEO[category].title
  }
  return `${CATEGORY_SEO[category].title} — Free ${CATEGORY_LABELS[category]} Tools`
}
