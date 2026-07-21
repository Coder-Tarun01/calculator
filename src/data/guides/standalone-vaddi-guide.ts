import type { Guide } from './types'

/** Standalone SEO guide for Vaddi / rupee interest (not tied to a single calculator formula rewrite) */
export const VADDI_GUIDE: Guide = {
  slug: 'vaddi-rupee-interest-calculator-guide',
  title: 'Vaddi Calculator Guide: Rupee Interest (₹ per ₹100) Explained',
  description:
    'Learn what Vaddi (rupee interest) means in India, how ₹ per ₹100 quotes work, how to convert to approximate % p.a., and how to use CalcStudio’s free Vaddi calculators.',
  calculatorId: 'emi',
  calculatorSlug: 'emi-calculator',
  calculatorName: 'EMI Calculator',
  category: 'rupee-interest',
  keywords: [
    'vaddi calculator',
    'rupee interest calculator',
    'what is vaddi',
    'vaddi interest india',
    '₹ per 100 interest',
    'local interest calculator',
    'vaddi to percentage',
  ],
  publishedAt: '2026-07-21T00:00:00.000Z',
  relatedCalculatorIds: [
    'emi',
    'loan',
    'home-loan',
    'simple-interest',
    'compound-interest',
    'fd',
  ],
  content: {
    introduction: `In many parts of India, lenders still quote interest in rupees — “₹2 per ₹100 per month” — rather than bank-style percent per annum. That local style is commonly called Vaddi (or village / local interest). Without a clear Vaddi calculator, it is easy to underestimate total cost or to confuse a flat rupee quote with a reducing-balance EMI rate.

This guide explains rupee interest in plain language, shows the simple formula CalcStudio uses, and walks you through free online tools that support both % p.a. and ₹ Vaddi modes. Existing bank EMI formulas on CalcStudio stay unchanged; Vaddi is an optional tab for local quotes.`,
    whatIs: `Vaddi is a traditional way of stating the cost of borrowing as rupees charged per hundred rupees of principal for a stated period (often a month, sometimes a year). Example: ₹2 per ₹100 per month on ₹1,00,000 means ₹2,000 interest each month in a simple Vaddi model.

It is not the same as a bank home-loan EMI at “8.5% p.a.” Bank EMI uses reducing balance and monthly compounding conventions. Vaddi is usually closer to simple interest on the stated principal. Always ask your lender whether the quote is monthly or yearly, and whether fees or compounding apply.`,
    whyItMatters: `A quote that sounds small in rupees can still be expensive over a year. Converting Vaddi into total interest and an approximate % p.a. helps you:

• Compare a local lender with a bank or NBFC offer
• Decide if shorter tenure saves meaningful interest
• Avoid mixing % and ₹ inputs on the wrong formula

For households and small businesses that still see gold-loan desks or informal advances priced in rupees per hundred, a free Vaddi calculator is a practical decision aid — not a substitute for reading the agreement.`,
    whenToUse: `Use a rupee interest calculator when:

• Someone quotes “₹X per ₹100” for a month or year
• You want total interest before agreeing to tenure
• You need a rough % p.a. equivalent for comparison only

Use the % per annum EMI calculators when you have a bank sanction letter, NBFC rate card, or formal amortizing loan. Do not paste a Vaddi rupee number into the % rate field.`,
    howItWorks: `CalcStudio’s ₹ Vaddi mode uses simple interest:

Monthly interest = (Principal ÷ 100) × Vaddi rupees
(If the quote is yearly, the monthly rate is derived from the yearly rupees-per-hundred.)

Total interest = Monthly interest × number of months
Total payable = Principal + Total interest

An approximate equivalent % p.a. is shown for comparison. It is not a promise that a bank would charge the same under reducing-balance EMI.

Workflow: open EMI, Loan, Home Loan, Personal Loan, Car Loan, Mortgage, Simple Interest, Compound Interest, or FD → switch to ₹ Vaddi → enter principal, ₹ per ₹100, period, and tenure → review results.`,
    steps: [
      'Open the Rupee Interest category or any Vaddi-supported calculator on CalcStudio.',
      'Leave % per annum selected if you have a bank rate; switch to ₹ Vaddi for local quotes.',
      'Enter principal and tenure carefully (confirm months vs years).',
      'Enter Vaddi as rupees per ₹100 and choose monthly or yearly period.',
      'Note monthly interest, total interest, and total payable.',
      'Compare the approximate % p.a. with any formal bank offer on the % tab (separate run).',
      'Confirm fees and compounding with the lender before you commit.',
    ],
    realLifeExamples: [
      {
        title: 'Local advance at ₹2 per ₹100 per month',
        body: `Principal ₹1,00,000 for 12 months at ₹2 / ₹100 / month.

Monthly interest = (1,00,000 ÷ 100) × 2 = ₹2,000
Total interest = ₹2,000 × 12 = ₹24,000
Total payable = ₹1,24,000

Use the EMI or Simple Interest calculator’s ₹ Vaddi tab to reproduce this in seconds and export or share the result.`,
      },
      {
        title: 'Same principal vs a bank % quote',
        body: `Keep the Vaddi scenario on the ₹ tab. Separately, enter the bank rate and tenure on the % per annum tab (for example a personal loan EMI). Compare total interest side by side. Do not convert by guessing — run both modes so the formulas stay correct.`,
      },
    ],
    commonMistakes: [
      'Entering Vaddi rupees into the % interest rate field.',
      'Assuming monthly and yearly “₹2” quotes cost the same.',
      'Ignoring processing fees, insurance, or compounding in the written agreement.',
      'Treating equivalent % p.a. as an exact bank EMI rate.',
      'Comparing only monthly installment without looking at total interest.',
    ],
    tips: [
      'Always ask: is the quote per month or per year?',
      'Stress-test a shorter and longer tenure on the same Vaddi rate.',
      'Use Simple Interest for flat Vaddi checks; use EMI tools when you also need installment context.',
      'Bookmark the Rupee Interest category for all Vaddi-supported calculators in one place.',
      'Re-run numbers if the lender changes the rupee quote or adds charges.',
    ],
    faqs: [
      {
        question: 'What is a Vaddi calculator used for?',
        answer:
          'It converts Indian local interest quotes (rupees per ₹100) into monthly interest, total interest, and total payable, and can show an approximate % p.a. for comparison.',
      },
      {
        question: 'Is Vaddi legal or the same as RBI bank rates?',
        answer:
          'Vaddi is a quoting style, not a substitute for regulated bank pricing. Formal banks and NBFCs usually quote % p.a. Always follow applicable laws and read your contract; CalcStudio provides estimates only.',
      },
      {
        question: 'Which CalcStudio tools support Vaddi?',
        answer:
          'EMI, Loan, Home Loan, Personal Loan, Car Loan, Mortgage, Simple Interest, Compound Interest, and FD. Browse them under the Rupee Interest category.',
      },
      {
        question: 'Will this change my EMI page SEO URL or default formula?',
        answer:
          'No. Calculator URLs and default % p.a. formulas stay the same. Vaddi is an optional on-page mode and additive content.',
      },
    ],
    summary: `Vaddi (rupee interest) quotes cost as ₹ per ₹100 of principal. Use CalcStudio’s free Vaddi calculators to see total interest clearly, and keep bank offers on the % per annum tab. Start from the Rupee Interest category or open the EMI calculator and switch to ₹ Vaddi when your quote is local-style.`,
  },
}
