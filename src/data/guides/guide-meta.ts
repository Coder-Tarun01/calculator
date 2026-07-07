import type { GuideMeta } from './types'

/** SEO metadata and slugs for every calculator guide */
export const GUIDE_META_BY_CALCULATOR_ID: Record<string, Omit<GuideMeta, 'calculatorId' | 'category' | 'publishedAt'>> = {
  emi: {
    slug: 'how-to-calculate-emi-in-india',
    title: 'How to Calculate EMI in India (Complete Guide)',
    description:
      'Learn how EMI is calculated in India with formulas, worked examples, and tips. Understand monthly loan repayments before you borrow.',
    keywords: ['emi calculation', 'how to calculate emi', 'loan emi india', 'emi formula'],
  },
  sip: {
    slug: 'sip-investment-guide-for-beginners',
    title: 'SIP Investment Guide for Beginners',
    description:
      'A complete SIP guide for Indian investors — how systematic investment plans work, returns projection, and mistakes to avoid.',
    keywords: ['sip guide', 'sip investment', 'mutual fund sip', 'systematic investment plan'],
  },
  gst: {
    slug: 'gst-calculation-explained-with-examples',
    title: 'GST Calculation Explained with Examples',
    description:
      'Understand GST inclusive and exclusive pricing in India with step-by-step examples for 5%, 12%, 18%, and 28% slabs.',
    keywords: ['gst calculation', 'gst explained', 'gst inclusive exclusive', 'india gst guide'],
  },
  bmi: {
    slug: 'bmi-chart-healthy-weight-guide',
    title: 'BMI Chart & Healthy Weight Guide',
    description:
      'Learn what BMI means, how to calculate it, and how to interpret BMI categories for adults with practical examples.',
    keywords: ['bmi chart', 'healthy weight guide', 'body mass index', 'bmi categories'],
  },
  salary: {
    slug: 'salary-breakdown-guide',
    title: 'Salary Breakdown Guide: CTC to In-Hand Pay',
    description:
      'Understand how salary is structured in India — CTC, basic, HRA, PF deductions, and how to estimate your in-hand salary.',
    keywords: ['salary breakdown', 'ctc to in hand', 'salary structure india', 'take home salary'],
  },
  percentage: {
    slug: 'percentage-calculation-guide',
    title: 'Percentage Calculation Guide with Examples',
    description:
      'Master percentage math — find percent of a number, percentage change, and compare values with clear step-by-step examples.',
    keywords: ['percentage calculation', 'how to calculate percentage', 'percent guide'],
  },
  age: {
    slug: 'how-age-calculation-works',
    title: 'How Age Calculation Works',
    description:
      'Learn how exact age is calculated in years, months, and days — including leap years and date-of-birth edge cases.',
    keywords: ['age calculation', 'how old am i', 'date of birth age', 'exact age'],
  },
  loan: {
    slug: 'loan-emi-calculation-guide',
    title: 'Loan EMI Calculation Guide',
    description:
      'A practical guide to loan EMI math — principal, interest rate, tenure, and how lenders compute your monthly repayment.',
    keywords: ['loan emi', 'loan calculation', 'monthly repayment guide'],
  },
  'home-loan': {
    slug: 'home-loan-emi-complete-guide',
    title: 'Home Loan EMI Complete Guide for India',
    description:
      'Plan your home purchase with a clear guide to home loan EMI, interest cost, tenure trade-offs, and affordability checks.',
    keywords: ['home loan emi', 'housing loan guide', 'home loan india'],
  },
  'personal-loan': {
    slug: 'personal-loan-emi-guide',
    title: 'Personal Loan EMI Guide',
    description:
      'Understand personal loan EMI before you apply — rates, tenure, total interest, and how to compare offers from banks and NBFCs.',
    keywords: ['personal loan emi', 'personal loan guide', 'unsecured loan india'],
  },
  'car-loan': {
    slug: 'car-loan-emi-guide',
    title: 'Car Loan EMI Guide',
    description:
      'Calculate and compare car loan EMIs with this guide covering down payment, tenure, interest, and total ownership cost.',
    keywords: ['car loan emi', 'auto loan guide', 'vehicle loan india'],
  },
  mortgage: {
    slug: 'mortgage-payment-guide',
    title: 'Mortgage Payment Calculation Guide',
    description:
      'Learn how mortgage payments are calculated, what affects your monthly outgo, and how to plan long-term housing finance.',
    keywords: ['mortgage calculator guide', 'mortgage payment', 'housing finance'],
  },
  'compound-interest': {
    slug: 'compound-interest-explained',
    title: 'Compound Interest Explained with Examples',
    description:
      'Discover how compound interest grows wealth over time with formulas, frequency effects, and real investment scenarios.',
    keywords: ['compound interest', 'compounding guide', 'investment growth'],
  },
  'simple-interest': {
    slug: 'simple-interest-calculation-guide',
    title: 'Simple Interest Calculation Guide',
    description:
      'Learn simple interest formulas, when they apply, and how they differ from compound interest with worked examples.',
    keywords: ['simple interest', 'interest calculation', 'simple vs compound'],
  },
  fd: {
    slug: 'fixed-deposit-returns-explained',
    title: 'Fixed Deposit Returns Explained',
    description:
      'A complete FD guide for India — how banks calculate maturity value, tenure impact, and TDS considerations for savers.',
    keywords: ['fixed deposit', 'fd returns', 'fd calculation india'],
  },
  rd: {
    slug: 'recurring-deposit-guide',
    title: 'Recurring Deposit (RD) Complete Guide',
    description:
      'Understand RD maturity calculations, monthly deposit discipline, and how recurring deposits compare to SIP and FD.',
    keywords: ['recurring deposit', 'rd calculator guide', 'rd returns india'],
  },
  ppf: {
    slug: 'complete-ppf-guide',
    title: 'Complete PPF Guide for India',
    description:
      'Everything you need to know about Public Provident Fund — contributions, interest, 15-year lock-in, and corpus projection.',
    keywords: ['ppf guide', 'public provident fund', 'ppf calculation'],
  },
  epf: {
    slug: 'epf-corpus-calculation-guide',
    title: 'EPF Corpus Calculation Guide',
    description:
      'Learn how Employee Provident Fund contributions build retirement savings with employer match and interest compounding.',
    keywords: ['epf guide', 'provident fund', 'epf corpus calculation'],
  },
  retirement: {
    slug: 'retirement-planning-guide-india',
    title: 'Retirement Planning Guide for India',
    description:
      'Plan retirement corpus with inflation-adjusted expenses, post-retirement returns, and sustainable withdrawal strategies.',
    keywords: ['retirement planning', 'retirement corpus', 'retirement guide india'],
  },
  inflation: {
    slug: 'inflation-impact-guide',
    title: 'Inflation Impact Guide: Future Value of Money',
    description:
      'See how inflation erodes purchasing power and learn to project future costs for goals, fees, and retirement planning.',
    keywords: ['inflation calculator', 'future value money', 'inflation impact'],
  },
  roi: {
    slug: 'return-on-investment-guide',
    title: 'Return on Investment (ROI) Guide',
    description:
      'Calculate and interpret ROI for investments, business projects, and personal finance decisions with clear examples.',
    keywords: ['roi guide', 'return on investment', 'investment returns'],
  },
  cagr: {
    slug: 'cagr-calculation-guide',
    title: 'CAGR Calculation Guide',
    description:
      'Learn Compound Annual Growth Rate — the standard way to measure investment performance over multiple years.',
    keywords: ['cagr', 'compound annual growth rate', 'investment cagr'],
  },
  'emergency-fund': {
    slug: 'emergency-fund-planning-guide',
    title: 'Emergency Fund Planning Guide',
    description:
      'Build financial resilience with the right emergency fund size — how many months of expenses to save and where to park money.',
    keywords: ['emergency fund', 'financial safety net', 'emergency savings'],
  },
  'step-up-sip': {
    slug: 'step-up-sip-investment-guide',
    title: 'Step-Up SIP Investment Guide',
    description:
      'Increase your SIP annually to accelerate wealth creation — how step-up SIP works and why it beats flat monthly investing.',
    keywords: ['step up sip', 'increasing sip', 'sip step up guide'],
  },
  'stock-average': {
    slug: 'stock-average-price-guide',
    title: 'Stock Average Price Calculation Guide',
    description:
      'Learn how to calculate average buy price across multiple stock purchases for better portfolio tracking and tax planning.',
    keywords: ['stock average price', 'average cost basis', 'share average calculator'],
  },
  bmr: {
    slug: 'bmr-calculation-guide',
    title: 'BMR Calculation Guide',
    description:
      'Understand Basal Metabolic Rate — how many calories your body burns at rest and how BMR supports diet planning.',
    keywords: ['bmr calculation', 'basal metabolic rate', 'bmr guide'],
  },
  calories: {
    slug: 'daily-calorie-needs-guide',
    title: 'Daily Calorie Needs Guide',
    description:
      'Estimate daily calorie requirements based on age, weight, height, activity level, and weight loss or gain goals.',
    keywords: ['calorie calculator', 'daily calories', 'tdee guide'],
  },
  'body-fat': {
    slug: 'body-fat-percentage-guide',
    title: 'Body Fat Percentage Guide',
    description:
      'Learn how body fat percentage is estimated, why it matters beyond BMI, and how to interpret your results.',
    keywords: ['body fat percentage', 'body composition', 'body fat guide'],
  },
  'water-intake': {
    slug: 'daily-water-intake-guide',
    title: 'Daily Water Intake Guide',
    description:
      'Find out how much water you should drink daily based on weight, climate, and activity with practical hydration tips.',
    keywords: ['water intake', 'hydration guide', 'how much water to drink'],
  },
  'pregnancy-due-date': {
    slug: 'pregnancy-due-date-guide',
    title: 'Pregnancy Due Date Calculation Guide',
    description:
      'Learn how due dates are estimated from LMP, what the 40-week pregnancy timeline means, and when to consult your doctor.',
    keywords: ['pregnancy due date', 'expected delivery date', 'lmp due date'],
  },
  ovulation: {
    slug: 'ovulation-calculator-guide',
    title: 'Ovulation & Fertile Window Guide',
    description:
      'Understand ovulation timing, fertile windows, and cycle length for family planning with calendar-based methods.',
    keywords: ['ovulation calculator', 'fertile window', 'ovulation guide'],
  },
  'healthy-weight': {
    slug: 'healthy-weight-range-guide',
    title: 'Healthy Weight Range Guide',
    description:
      'Find your healthy weight range from height using BMI-based guidelines and learn how to set realistic weight goals.',
    keywords: ['healthy weight', 'ideal weight range', 'weight by height'],
  },
  average: {
    slug: 'average-calculation-guide',
    title: 'Average (Mean) Calculation Guide',
    description:
      'Learn how to calculate arithmetic mean for grades, expenses, and data sets with examples and common pitfalls.',
    keywords: ['average calculation', 'mean calculator', 'how to find average'],
  },
  ratio: {
    slug: 'ratio-calculation-guide',
    title: 'Ratio Calculation Guide',
    description:
      'Master ratios for recipes, finance, and exams — simplify, compare, and solve proportion problems step by step.',
    keywords: ['ratio calculator', 'ratio guide', 'simplify ratio'],
  },
  fraction: {
    slug: 'fraction-math-guide',
    title: 'Fraction Math Guide',
    description:
      'Add, subtract, multiply, and divide fractions with clear steps for students and everyday arithmetic.',
    keywords: ['fraction calculator', 'fraction math', 'fraction operations'],
  },
  gpa: {
    slug: 'gpa-calculation-guide',
    title: 'GPA Calculation Guide',
    description:
      'Calculate semester GPA from grades and credits with examples for students tracking academic performance.',
    keywords: ['gpa calculation', 'grade point average', 'gpa guide'],
  },
  cgpa: {
    slug: 'cgpa-calculation-guide',
    title: 'CGPA Calculation Guide',
    description:
      'Learn how cumulative GPA is computed across semesters and how CGPA affects placements and higher studies.',
    keywords: ['cgpa calculation', 'cumulative gpa', 'cgpa guide'],
  },
  'profit-margin': {
    slug: 'profit-margin-guide',
    title: 'Profit Margin Calculation Guide',
    description:
      'Calculate gross and net profit margins for your business to price products correctly and track profitability.',
    keywords: ['profit margin', 'margin calculation', 'business profitability'],
  },
  discount: {
    slug: 'discount-calculation-guide',
    title: 'Discount Calculation Guide',
    description:
      'Find sale prices, savings amounts, and effective discounts during shopping with percentage-off math explained.',
    keywords: ['discount calculation', 'sale price', 'percent off guide'],
  },
  commission: {
    slug: 'sales-commission-guide',
    title: 'Sales Commission Calculation Guide',
    description:
      'Compute sales commissions for agents and freelancers — flat rate, tiered, and percentage-based structures.',
    keywords: ['commission calculation', 'sales commission', 'agent commission'],
  },
  'sales-tax': {
    slug: 'sales-tax-calculation-guide',
    title: 'Sales Tax Calculation Guide',
    description:
      'Add or extract sales tax on purchases and invoices with inclusive and exclusive pricing examples.',
    keywords: ['sales tax', 'tax calculation', 'vat sales tax guide'],
  },
  markup: {
    slug: 'markup-pricing-guide',
    title: 'Markup Pricing Guide for Business',
    description:
      'Set selling prices using markup on cost — understand markup vs margin and avoid underpricing products.',
    keywords: ['markup calculator', 'pricing markup', 'retail markup guide'],
  },
  hra: {
    slug: 'hra-exemption-guide-india',
    title: 'HRA Exemption Guide for India',
    description:
      'Learn how House Rent Allowance exemption is calculated under Indian income tax with metro and non-metro rules.',
    keywords: ['hra exemption', 'hra calculation', 'house rent allowance india'],
  },
  tip: {
    slug: 'tip-calculation-guide',
    title: 'Tip Calculation Guide',
    description:
      'Split restaurant bills and calculate tips fairly for groups with percentage-based gratuity examples.',
    keywords: ['tip calculator', 'gratuity tip', 'split bill tip'],
  },
  'employee-salary': {
    slug: 'employee-salary-breakdown-guide',
    title: 'Employee Salary Breakdown Guide',
    description:
      'Decode payslip components — gross pay, deductions, net salary, and statutory contributions for employees.',
    keywords: ['employee salary', 'payslip breakdown', 'net salary guide'],
  },
  gratuity: {
    slug: 'gratuity-calculation-guide-india',
    title: 'Gratuity Calculation Guide for India',
    description:
      'Estimate gratuity payable on retirement or resignation under the Payment of Gratuity Act with worked examples.',
    keywords: ['gratuity calculation', 'gratuity india', 'employee gratuity'],
  },
  breakeven: {
    slug: 'break-even-analysis-guide',
    title: 'Break-Even Analysis Guide',
    description:
      'Find how many units you must sell to cover costs — essential break-even math for startups and small business.',
    keywords: ['break even analysis', 'breakeven point', 'business break even'],
  },
  attendance: {
    slug: 'attendance-percentage-guide',
    title: 'Attendance Percentage Guide',
    description:
      'Calculate class attendance percentage and find how many sessions you need to meet minimum attendance rules.',
    keywords: ['attendance percentage', 'class attendance', 'attendance calculator'],
  },
  grade: {
    slug: 'grade-calculation-guide',
    title: 'Grade Calculation Guide',
    description:
      'Convert marks to letter grades and understand grading scales used in schools and universities.',
    keywords: ['grade calculator', 'letter grade', 'marks to grade'],
  },
  'marks-percentage': {
    slug: 'marks-to-percentage-guide',
    title: 'Marks to Percentage Conversion Guide',
    description:
      'Convert exam marks to percentage accurately for board exams, semesters, and competitive test scoring.',
    keywords: ['marks percentage', 'exam percentage', 'score conversion'],
  },
  'date-difference': {
    slug: 'date-difference-calculation-guide',
    title: 'Date Difference Calculation Guide',
    description:
      'Calculate days, weeks, and months between two dates for contracts, deadlines, and project planning.',
    keywords: ['date difference', 'days between dates', 'date calculator guide'],
  },
  'time-duration': {
    slug: 'time-duration-calculation-guide',
    title: 'Time Duration Calculation Guide',
    description:
      'Add and subtract hours and minutes for work shifts, travel time, and scheduling with step-by-step methods.',
    keywords: ['time duration', 'hours minutes calculator', 'time difference guide'],
  },
}
