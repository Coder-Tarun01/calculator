import type { CalculatorCategory } from '@/types'

export const SITE_NAME = 'CalcStudio'
export const SITE_URL = 'https://calcstudio.taruninti.in'
export const SITE_TAGLINE = 'Calculate Anything. Fast. Accurate. Free.'
export const SITE_DESCRIPTION =
  'CalcStudio — premium online calculator studio with 50+ free finance, health, tax, math, and business tools. Instant results, beautiful charts, and zero ads.'

export const PORTFOLIO_URL = 'https://taruninti.in/'
export const WEB_DEV_SERVICE_URL = 'https://taruninti.in/services/web-development-kakinada/'

export interface NetworkWebsite {
  name: string
  url: string
  title: string
  description: string
}

export const NETWORK_WEBSITES: NetworkWebsite[] = [
  {
    name: 'Tarun Inti',
    url: 'https://taruninti.in/',
    title: 'Tarun Inti — Full-Stack Developer & Designer Portfolio',
    description: 'Official portfolio and custom web engineering services',
  },
  {
    name: 'Washing Machine Repair in Kakinada',
    url: 'https://washingmachinerepairinkakinada.taruninti.in/',
    title: 'Washing Machine Repair Service in Kakinada',
    description: 'Doorstep washing machine repair & service in Kakinada',
  },
  {
    name: 'Fridge Repair in Kakinada',
    url: 'https://fridgerepairinkakinada.taruninti.in/',
    title: 'Fridge & Refrigerator Repair Service in Kakinada',
    description: 'Fast refrigerator and fridge repair in Kakinada',
  },
  {
    name: 'AC Repair in Kakinada',
    url: 'https://acrepairinkakinada.taruninti.in/',
    title: 'AC Repair & Service in Kakinada',
    description: 'Expert split and window AC repair in Kakinada',
  },
]

export const STORAGE_KEYS = {
  theme: 'calcstudio-theme',
  favorites: 'calcstudio-favorites',
  history: 'calcstudio-history',
  recent: 'calcstudio-recent',
  usage: 'calcstudio-usage',
  searchHistory: 'calcstudio-search-history',
  feedback: 'calcstudio-feedback',
  adminConfig: 'calcstudio-admin-config',
  adminPasswordHash: 'calcstudio-admin-pw-hash',
  adminSession: 'calcstudio-admin-session',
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
