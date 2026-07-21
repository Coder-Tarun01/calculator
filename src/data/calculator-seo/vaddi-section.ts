import type { CalculatorContent } from '@/types'
import { supportsVaddi } from '@/data/vaddi-eligible'

/** Shared additive SEO block for Vaddi — does not replace primary calculator copy */
export const DEFAULT_VADDI_SECTION: NonNullable<CalculatorContent['vaddiSection']> = {
  whatIs: `Vaddi (also called local or village interest) is a traditional Indian way of quoting interest in rupees — typically ₹X for every ₹100 of principal over a month or year — instead of bank-style % per annum. Many informal lenders, gold loans in some regions, and local agreements still use this format.

CalcStudio’s ₹ Vaddi mode converts that quote into monthly interest, total interest, and total payable for your principal and tenure. It sits alongside the standard % p.a. calculator and does not change bank EMI formulas.`,
  howItWorks: `Enter principal, the Vaddi rate as rupees per ₹100, whether the quote is monthly or yearly, and the tenure. Interest for each month is (Principal ÷ 100) × Vaddi rupees (adjusted if the quote is yearly). Total interest is monthly interest × number of months.

An approximate equivalent % p.a. is shown only for comparison with formal bank rates. Always confirm terms with the lender; local agreements may include additional charges or different compounding customs.`,
  formula: {
    title: 'Vaddi (₹) Interest Formula',
    description: 'Simple rupee-based interest on principal using the local ₹-per-₹100 quote.',
    formula: 'Monthly Interest = (Principal / 100) × Vaddi ₹  |  Total Interest = Monthly Interest × Months',
    variables: [
      { symbol: 'Principal', meaning: 'Amount borrowed or lent' },
      { symbol: 'Vaddi ₹', meaning: 'Rupees charged per ₹100 for the quoted period' },
      { symbol: 'Months', meaning: 'Total tenure in months' },
    ],
  },
  faqs: [
    {
      question: 'What does ₹2 per ₹100 per month mean in Vaddi?',
      answer:
        'It means for every ₹100 of principal, ₹2 interest is charged each month. On ₹1,00,000 that is ₹2,000 per month in simple Vaddi terms. Always check whether your agreement uses monthly or yearly quotes.',
    },
    {
      question: 'Is Vaddi the same as bank EMI % p.a.?',
      answer:
        'No. Bank EMI uses reducing-balance % per annum. Vaddi is usually a flat rupee quote on principal. Use the % per annum tab for formal EMI and the ₹ Vaddi tab for local rupee quotes. The “equivalent % p.a.” figure is only a rough comparison.',
    },
    {
      question: 'Does switching to Vaddi change my share link or SEO page?',
      answer:
        'No. The page URL and default calculator remain the % p.a. tool. Vaddi is an optional on-page mode. Share links continue to use standard rate parameters so existing bookmarks stay valid.',
    },
    {
      question: 'Should I use Vaddi for home loan bank offers?',
      answer:
        'For bank or NBFC home loan offers, use the % per annum EMI calculator. Use Vaddi only when the lender quotes interest in rupees per hundred (local style). Mixing the two systems without converting carefully can misstate your cost.',
    },
  ],
}

export function attachVaddiSection(
  content: CalculatorContent,
  calculatorId: string,
): CalculatorContent {
  if (!supportsVaddi(calculatorId)) return content
  if (content.vaddiSection) return content

  const vaddiFaqs = DEFAULT_VADDI_SECTION.faqs
  const existingQuestions = new Set(content.faqs.map((f) => f.question))
  const newFaqs = vaddiFaqs.filter((f) => !existingQuestions.has(f.question))

  return {
    ...content,
    vaddiSection: DEFAULT_VADDI_SECTION,
    faqs: [...content.faqs, ...newFaqs],
  }
}
