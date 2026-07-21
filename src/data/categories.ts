import type { CategoryMeta } from '@/types'

export const categories: CategoryMeta[] = [
  {
    id: 'finance',
    slug: 'finance',
    name: 'Finance Calculators',
    description: 'EMI, SIP, loans, FD, investments, and personal finance tools.',
    icon: 'Wallet',
  },
  {
    id: 'rupee-interest',
    slug: 'rupee-interest',
    name: 'Rupee Interest Calculators',
    description:
      'Free Vaddi calculator & rupee interest tools — convert ₹ per ₹100 quotes for EMI, loans, FD, and interest.',
    icon: 'IndianRupee',
  },
  {
    id: 'health',
    slug: 'health',
    name: 'Health Calculators',
    description: 'BMI, BMR, calories, fitness, and wellness calculators.',
    icon: 'Heart',
  },
  {
    id: 'business',
    slug: 'business',
    name: 'Business Calculators',
    description: 'Salary, profit, margin, discount, and business planning tools.',
    icon: 'Briefcase',
  },
  {
    id: 'tax',
    slug: 'tax',
    name: 'Tax Calculators',
    description: 'GST, income tax, and tax planning calculators.',
    icon: 'Receipt',
  },
  {
    id: 'math',
    slug: 'math',
    name: 'Math Calculators',
    description: 'Percentage, ratio, average, GPA, and mathematical tools.',
    icon: 'Calculator',
  },
  {
    id: 'education',
    slug: 'education',
    name: 'Education Calculators',
    description: 'GPA, grade, attendance, and academic planning tools.',
    icon: 'GraduationCap',
  },
  {
    id: 'time',
    slug: 'time',
    name: 'Time Calculators',
    description: 'Age, date difference, and duration calculators.',
    icon: 'Clock',
  },
  {
    id: 'developer',
    slug: 'developer',
    name: 'Developer Tools',
    description: 'Unit converters, encoding, and developer utilities.',
    icon: 'Code',
  },
]

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getCategoryById(id: string): CategoryMeta | undefined {
  return categories.find((c) => c.id === id)
}
