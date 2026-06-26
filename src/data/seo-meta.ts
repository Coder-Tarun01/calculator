import type { CalculatorCategory } from '@/types'
import { CATEGORY_LABELS } from '@/constants'

export interface CategorySEO {
  title: string
  description: string
  introduction: string
  audience: string
  faqs: { question: string; answer: string }[]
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
      'CalcStudio — 50+ free online calculators for finance, health, tax, math, and business. Instant EMI, SIP, GST, BMI results with charts. No ads, no signup.',
    keywords: ['online calculator', 'free calculator', 'emi calculator', 'finance calculator', 'gst calculator'],
  },
  allCalculators: {
    title: 'All Calculators',
    description:
      'Browse all 50+ free CalcStudio calculators — finance, health, business, tax, math, education, and time tools with instant results.',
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
  { question: 'How many calculators does CalcStudio offer?', answer: 'CalcStudio offers 50+ calculators across finance, health, business, tax, math, education, and time categories.' },
  { question: 'How do I find a specific calculator?', answer: 'Use the search bar on the homepage or browse by category. You can also view the full list on the All Calculators page.' },
] as const

export function getCategorySeoTitle(category: CalculatorCategory): string {
  return `${CATEGORY_SEO[category].title} — Free ${CATEGORY_LABELS[category]} Tools`
}
