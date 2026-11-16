import type { CalculatorCategory } from '@/types'

export const SITE_NAME = 'CalcStudio'
export const SITE_URL = 'https://calcstudio.taruninti.in'
export const SITE_TAGLINE = 'Calculate Anything. Fast. Accurate. Free.'
export const SITE_DESCRIPTION =
  'CalcStudio — premium online calculator studio with 50+ free finance, health, tax, math, and business tools. Instant results, beautiful charts, and zero ads.'

export const PORTFOLIO_URL = 'https://taruninti.in/'
export const WEB_DEV_SERVICE_URL = 'https://taruninti.in/services/web-development-kakinada/'

export const STORAGE_KEYS = {
  theme: 'calcstudio-theme',
  favorites: 'calcstudio-favorites',
  history: 'calcstudio-history',
  recent: 'calcstudio-recent',
  usage: 'calcstudio-usage',
  searchHistory: 'calcstudio-search-history',
  feedback: 'calcstudio-feedback',
} as const

export const CATEGORY_LABELS: Record<CalculatorCategory, string> = {
  finance: 'Finance',
  'rupee-interest': 'Rupee Interest',
  health: 'Health',
  business: 'Business',
  tax: 'Tax',
  math: 'Math',
  education: 'Education',
  time: 'Time',
  developer: 'Developer',
}

export const CATEGORY_COLORS: Record<CalculatorCategory, string> = {
  finance: 'bg-emerald-500',
  'rupee-interest': 'bg-teal-600',
  health: 'bg-rose-500',
  business: 'bg-violet-500',
  tax: 'bg-amber-500',
  math: 'bg-blue-500',
  education: 'bg-cyan-500',
  time: 'bg-indigo-500',
  developer: 'bg-slate-500',
}

export const POPULAR_SEARCHES = [
  'EMI Calculator',
  'Vaddi Calculator',
  'Rupee Interest',
  'BMI Calculator',
  'GST Calculator',
  'SIP Calculator',
  'Step Up SIP Calculator',
  'Stock Average Calculator',
  'Salary Calculator',
  'Percentage Calculator',
  'Loan Calculator',
  'Compound Interest',
]
