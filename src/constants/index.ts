import type { CalculatorCategory } from '@/types'

export const SITE_NAME = 'Calchub'
export const SITE_URL = 'https://calchub.vercel.app'
export const SITE_TAGLINE = 'Calculate Anything. Fast. Accurate. Free.'
export const SITE_DESCRIPTION =
  'Calchub — premium online calculator hub with 50+ free finance, health, tax, math, and business tools. Instant results, beautiful charts, and zero ads.'

export const STORAGE_KEYS = {
  theme: 'calchub-theme',
  favorites: 'calchub-favorites',
  history: 'calchub-history',
  recent: 'calchub-recent',
  usage: 'calchub-usage',
  searchHistory: 'calchub-search-history',
  feedback: 'calchub-feedback',
} as const

export const CATEGORY_LABELS: Record<CalculatorCategory, string> = {
  finance: 'Finance',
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
  'BMI Calculator',
  'GST Calculator',
  'SIP Calculator',
  'Salary Calculator',
  'Percentage Calculator',
  'Loan Calculator',
  'Compound Interest',
]
