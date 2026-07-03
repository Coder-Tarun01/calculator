import type { CalculatorField, ChartDataPoint, ComputeFn, ResultItem } from '@/types'
import {
  calculateAge,
  calculateBMI,
  calculateEMI,
  calculateGST,
  calculatePercentage,
  calculateSalary,
  calculateSIP,
  calculateStepUpSIP,
  calculateStockAverage,
} from '@/utils/calculations'
import { formatIndianCurrency, formatNumber, formatPercent } from '@/utils/format'

function num(inputs: Record<string, number | string>, key: string, fallback = 0): number {
  const raw = inputs[key]
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw
  if (typeof raw === 'string') {
    const parsed = parseFloat(raw.replace(/[₹%,\s]/g, ''))
    return Number.isFinite(parsed) ? parsed : fallback
  }
  return fallback
}

function str(inputs: Record<string, number | string>, key: string, fallback = ''): string {
  const raw = inputs[key]
  return raw != null ? String(raw) : fallback
}

function parseInputDate(value: string): Date {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? new Date() : d
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a))
  let y = Math.abs(Math.round(b))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

function letterGrade(percent: number): string {
  if (percent >= 90) return 'A+'
  if (percent >= 80) return 'A'
  if (percent >= 70) return 'B+'
  if (percent >= 60) return 'B'
  if (percent >= 50) return 'C'
  if (percent >= 40) return 'D'
  return 'F'
}

export const LOAN_FIELDS: CalculatorField[] = [
  {
    id: 'principal',
    label: 'Loan Amount',
    type: 'currency',
    defaultValue: 1000000,
    min: 10000,
    max: 100000000,
    step: 10000,
    hint: 'Total principal borrowed',
  },
  {
    id: 'rate',
    label: 'Interest Rate',
    type: 'percent',
    defaultValue: 8.5,
    min: 1,
    max: 30,
    step: 0.1,
    unit: '% p.a.',
  },
  {
    id: 'years',
    label: 'Loan Tenure',
    type: 'years',
    defaultValue: 20,
    min: 1,
    max: 30,
    step: 1,
    unit: 'years',
  },
]

function computeLoan(
  inputs: Record<string, number | string>,
  loanLabel = 'Loan',
): ReturnType<ComputeFn> {
  const principal = num(inputs, 'principal')
  const rate = num(inputs, 'rate')
  const years = num(inputs, 'years')
  const { emi, totalPayment, totalInterest } = calculateEMI(principal, rate, years)

  const results: ResultItem[] = [
    { label: 'Monthly EMI', value: formatIndianCurrency(emi), highlight: true },
    { label: 'Total Payment', value: formatIndianCurrency(totalPayment) },
    { label: 'Total Interest', value: formatIndianCurrency(totalInterest) },
    { label: 'Principal', value: formatIndianCurrency(principal) },
  ]

  const chartData: ChartDataPoint[] = [
    { name: 'Principal', value: Math.round(principal), color: '#3b82f6' },
    { name: 'Interest', value: Math.round(totalInterest), color: '#f59e0b' },
  ]

  return {
    results,
    resultText: `${loanLabel} EMI: ${formatIndianCurrency(emi)}/month over ${years} years`,
    shareParams: { principal: String(principal), rate: String(rate), years: String(years) },
    chartData,
  }
}

function computeCompoundInterest(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const principal = num(inputs, 'principal')
  const rate = num(inputs, 'rate')
  const years = num(inputs, 'years')
  const frequency = num(inputs, 'frequency', 12)
  const n = frequency
  const r = rate / 100
  const amount = principal * Math.pow(1 + r / n, n * years)
  const interest = amount - principal

  return {
    results: [
      { label: 'Maturity Amount', value: formatIndianCurrency(amount), highlight: true },
      { label: 'Principal', value: formatIndianCurrency(principal) },
      { label: 'Interest Earned', value: formatIndianCurrency(interest) },
      { label: 'Effective Annual Rate', value: formatPercent((Math.pow(1 + r / n, n) - 1) * 100) },
    ],
    resultText: `Maturity: ${formatIndianCurrency(amount)} (${formatIndianCurrency(interest)} interest)`,
    shareParams: {
      principal: String(principal),
      rate: String(rate),
      years: String(years),
      frequency: String(frequency),
    },
    chartData: [
      { name: 'Principal', value: Math.round(principal), color: '#3b82f6' },
      { name: 'Interest', value: Math.round(interest), color: '#22c55e' },
    ],
  }
}

function computeSimpleInterest(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const principal = num(inputs, 'principal')
  const rate = num(inputs, 'rate')
  const years = num(inputs, 'years')
  const interest = (principal * rate * years) / 100
  const amount = principal + interest

  return {
    results: [
      { label: 'Total Amount', value: formatIndianCurrency(amount), highlight: true },
      { label: 'Interest Earned', value: formatIndianCurrency(interest) },
      { label: 'Principal', value: formatIndianCurrency(principal) },
    ],
    resultText: `Total: ${formatIndianCurrency(amount)} with ${formatIndianCurrency(interest)} simple interest`,
    shareParams: { principal: String(principal), rate: String(rate), years: String(years) },
  }
}

function computeFD(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  return computeCompoundInterest({ ...inputs, frequency: num(inputs, 'frequency', 4) })
}

function computeRD(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const monthly = num(inputs, 'monthly')
  const rate = num(inputs, 'rate')
  const years = num(inputs, 'years')
  const { total, invested, returns } = calculateSIP(monthly, rate, years)

  return {
    results: [
      { label: 'Maturity Amount', value: formatIndianCurrency(total), highlight: true },
      { label: 'Total Deposited', value: formatIndianCurrency(invested) },
      { label: 'Interest Earned', value: formatIndianCurrency(returns) },
    ],
    resultText: `RD matures at ${formatIndianCurrency(total)}`,
    shareParams: { monthly: String(monthly), rate: String(rate), years: String(years) },
    chartData: [
      { name: 'Deposits', value: Math.round(invested), color: '#3b82f6' },
      { name: 'Interest', value: Math.round(returns), color: '#22c55e' },
    ],
  }
}

function computePPF(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const yearly = num(inputs, 'yearly')
  const rate = num(inputs, 'rate', 7.1)
  const years = num(inputs, 'years', 15)
  const r = rate / 100
  const maturity =
    r === 0 ? yearly * years : yearly * (((Math.pow(1 + r, years) - 1) / r) * (1 + r))
  const invested = yearly * years
  const interest = maturity - invested

  return {
    results: [
      { label: 'Maturity Value', value: formatIndianCurrency(maturity), highlight: true },
      { label: 'Total Invested', value: formatIndianCurrency(invested) },
      { label: 'Interest Earned', value: formatIndianCurrency(interest) },
    ],
    resultText: `PPF maturity: ${formatIndianCurrency(maturity)} after ${years} years`,
    shareParams: { yearly: String(yearly), rate: String(rate), years: String(years) },
  }
}

function computeEPF(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const basic = num(inputs, 'basic')
  const years = num(inputs, 'years')
  const rate = num(inputs, 'rate', 8.15)
  const employeeRate = num(inputs, 'employeeRate', 12)
  const employerRate = num(inputs, 'employerRate', 12)
  const monthlyEmployee = (basic * employeeRate) / 100
  const monthlyEmployer = (basic * employerRate) / 100
  const monthlyTotal = monthlyEmployee + monthlyEmployer
  const { total, invested, returns } = calculateSIP(monthlyTotal, rate, years)

  return {
    results: [
      { label: 'Projected Corpus', value: formatIndianCurrency(total), highlight: true },
      { label: 'Total Contributions', value: formatIndianCurrency(invested) },
      { label: 'Estimated Growth', value: formatIndianCurrency(returns) },
      { label: 'Monthly Employee PF', value: formatIndianCurrency(monthlyEmployee) },
      { label: 'Monthly Employer PF', value: formatIndianCurrency(monthlyEmployer) },
    ],
    resultText: `EPF corpus estimate: ${formatIndianCurrency(total)}`,
    shareParams: { basic: String(basic), years: String(years), rate: String(rate) },
  }
}

function computeInflation(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const amount = num(inputs, 'amount')
  const rate = num(inputs, 'rate')
  const years = num(inputs, 'years')
  const futureCost = amount * Math.pow(1 + rate / 100, years)
  const purchasingPower = amount / Math.pow(1 + rate / 100, years)

  return {
    results: [
      { label: 'Future Cost', value: formatIndianCurrency(futureCost), highlight: true },
      { label: "Today's Value Equivalent", value: formatIndianCurrency(purchasingPower) },
      { label: 'Price Increase', value: formatIndianCurrency(futureCost - amount) },
    ],
    resultText: `₹${formatNumber(amount)} today ≈ ${formatIndianCurrency(futureCost)} in ${years} years at ${rate}% inflation`,
    shareParams: { amount: String(amount), rate: String(rate), years: String(years) },
  }
}

function computeROI(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const initial = num(inputs, 'initial')
  const final = num(inputs, 'final')
  const gain = final - initial
  const roi = initial !== 0 ? (gain / initial) * 100 : 0

  return {
    results: [
      { label: 'ROI', value: formatPercent(roi), highlight: true },
      { label: 'Absolute Gain', value: formatIndianCurrency(gain) },
      { label: 'Initial Investment', value: formatIndianCurrency(initial) },
      { label: 'Final Value', value: formatIndianCurrency(final) },
    ],
    resultText: `ROI: ${formatPercent(roi)} (${formatIndianCurrency(gain)} gain)`,
    shareParams: { initial: String(initial), final: String(final) },
  }
}

function computeCAGR(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const initial = num(inputs, 'initial')
  const final = num(inputs, 'final')
  const years = num(inputs, 'years')
  const cagr = initial > 0 && years > 0 ? (Math.pow(final / initial, 1 / years) - 1) * 100 : 0

  return {
    results: [
      { label: 'CAGR', value: formatPercent(cagr), highlight: true },
      { label: 'Initial Value', value: formatIndianCurrency(initial) },
      { label: 'Final Value', value: formatIndianCurrency(final) },
      { label: 'Duration', value: `${formatNumber(years, 1)} years` },
    ],
    resultText: `CAGR: ${formatPercent(cagr)} over ${years} years`,
    shareParams: { initial: String(initial), final: String(final), years: String(years) },
  }
}

function computeRetirement(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const currentAge = num(inputs, 'currentAge')
  const retirementAge = num(inputs, 'retirementAge')
  const monthlyExpense = num(inputs, 'monthlyExpense')
  const inflation = num(inputs, 'inflation', 6)
  const returnRate = num(inputs, 'returnRate', 8)
  const lifeExpectancy = num(inputs, 'lifeExpectancy', 85)

  const yearsToRetire = Math.max(0, retirementAge - currentAge)
  const retirementYears = Math.max(1, lifeExpectancy - retirementAge)
  const monthlyAtRetirement = monthlyExpense * Math.pow(1 + inflation / 100, yearsToRetire)
  const annualExpense = monthlyAtRetirement * 12
  const r = returnRate / 100
  const corpus =
    r === 0 ? annualExpense * retirementYears : (annualExpense * (1 - Math.pow(1 + r, -retirementYears))) / r

  return {
    results: [
      { label: 'Required Corpus', value: formatIndianCurrency(corpus), highlight: true },
      { label: 'Monthly Expense at Retirement', value: formatIndianCurrency(monthlyAtRetirement) },
      { label: 'Years to Retire', value: `${formatNumber(yearsToRetire, 0)} years` },
      { label: 'Retirement Duration', value: `${formatNumber(retirementYears, 0)} years` },
    ],
    resultText: `Retirement corpus needed: ${formatIndianCurrency(corpus)}`,
    shareParams: {
      currentAge: String(currentAge),
      retirementAge: String(retirementAge),
      monthlyExpense: String(monthlyExpense),
    },
  }
}

function computeEmergencyFund(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const monthlyExpense = num(inputs, 'monthlyExpense')
  const months = num(inputs, 'months', 6)
  const fund = monthlyExpense * months

  return {
    results: [
      { label: 'Emergency Fund Target', value: formatIndianCurrency(fund), highlight: true },
      { label: 'Monthly Expenses', value: formatIndianCurrency(monthlyExpense) },
      { label: 'Coverage Period', value: `${formatNumber(months, 0)} months` },
    ],
    resultText: `Save ${formatIndianCurrency(fund)} (${months} months of expenses)`,
    shareParams: { monthlyExpense: String(monthlyExpense), months: String(months) },
  }
}

function computeBMR(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const weight = num(inputs, 'weight')
  const height = num(inputs, 'height')
  const age = num(inputs, 'age')
  const isFemale = str(inputs, 'gender', 'male') === 'female'
  const bmr = isFemale
    ? 10 * weight + 6.25 * height - 5 * age - 161
    : 10 * weight + 6.25 * height - 5 * age + 5

  return {
    results: [
      { label: 'BMR', value: `${formatNumber(bmr, 0)} kcal/day`, highlight: true },
      { label: 'Weekly Calories', value: `${formatNumber(bmr * 7, 0)} kcal` },
    ],
    resultText: `BMR: ${formatNumber(bmr, 0)} kcal/day`,
    shareParams: { weight: String(weight), height: String(height), age: String(age) },
  }
}

function computeCalories(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const bmrResult = computeBMR(inputs)
  const bmr = parseFloat(bmrResult.results[0].value)
  const activity = str(inputs, 'activity', 'moderate')
  const multipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9,
  }
  const factor = multipliers[activity] ?? 1.55
  const tdee = bmr * factor

  return {
    results: [
      { label: 'Daily Calories (TDEE)', value: `${formatNumber(tdee, 0)} kcal`, highlight: true },
      { label: 'BMR', value: `${formatNumber(bmr, 0)} kcal` },
      { label: 'Activity Level', value: activity },
    ],
    resultText: `Daily calorie need: ${formatNumber(tdee, 0)} kcal`,
    shareParams: { weight: str(inputs, 'weight'), height: str(inputs, 'height'), activity },
  }
}

function computeBodyFat(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const gender = str(inputs, 'gender', 'male')
  const height = num(inputs, 'height')
  const waist = num(inputs, 'waist')
  const neck = num(inputs, 'neck')
  const hip = num(inputs, 'hip')
  const isFemale = gender === 'female'

  let bodyFat = 0
  if (height > 0 && waist > neck) {
    if (isFemale && hip > 0) {
      bodyFat =
        163.205 * Math.log10(waist + hip - neck) -
        97.684 * Math.log10(height) -
        78.387
    } else if (!isFemale) {
      bodyFat = 86.01 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76
    }
  }

  bodyFat = Math.max(0, Math.min(60, bodyFat))
  let category = 'Athletic'
  if (bodyFat >= 32) category = 'Obese'
  else if (bodyFat >= 25) category = 'Overweight'
  else if (bodyFat >= 18) category = 'Average'
  else if (bodyFat >= 14) category = 'Fit'

  return {
    results: [
      { label: 'Body Fat', value: formatPercent(bodyFat, 1), highlight: true },
      { label: 'Category', value: category },
    ],
    resultText: `Body fat: ${formatPercent(bodyFat, 1)} (${category})`,
    shareParams: { gender, height: String(height), waist: String(waist), neck: String(neck) },
  }
}

function computeWaterIntake(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const weight = num(inputs, 'weight')
  const activity = str(inputs, 'activity', 'moderate')
  const activityBonus: Record<string, number> = {
    low: 0,
    moderate: 0.3,
    high: 0.6,
  }
  const liters = weight * 0.033 + (activityBonus[activity] ?? 0.3)
  const glasses = liters / 0.25

  return {
    results: [
      { label: 'Daily Water Intake', value: `${formatNumber(liters, 1)} L`, highlight: true },
      { label: 'Glasses (250 ml)', value: formatNumber(glasses, 0) },
    ],
    resultText: `Drink ${formatNumber(liters, 1)} liters of water daily`,
    shareParams: { weight: String(weight), activity },
  }
}

function computePregnancyDueDate(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const lmp = parseInputDate(str(inputs, 'lmp'))
  const dueDate = new Date(lmp)
  dueDate.setDate(dueDate.getDate() + 280)
  const today = new Date()
  const weeksPregnant = Math.floor((today.getTime() - lmp.getTime()) / (7 * 24 * 60 * 60 * 1000))
  const trimester = weeksPregnant < 13 ? '1st' : weeksPregnant < 27 ? '2nd' : '3rd'

  return {
    results: [
      {
        label: 'Estimated Due Date',
        value: dueDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        highlight: true,
      },
      { label: 'Weeks Pregnant', value: `${formatNumber(Math.max(0, weeksPregnant), 0)} weeks` },
      { label: 'Trimester', value: `${trimester} Trimester` },
    ],
    resultText: `Due date: ${dueDate.toLocaleDateString('en-IN')}`,
    shareParams: { lmp: lmp.toISOString().slice(0, 10) },
  }
}

function computeOvulation(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const lmp = parseInputDate(str(inputs, 'lmp'))
  const cycleLength = num(inputs, 'cycleLength', 28)
  const ovulationDay = new Date(lmp)
  ovulationDay.setDate(ovulationDay.getDate() + cycleLength - 14)
  const fertileStart = new Date(ovulationDay)
  fertileStart.setDate(fertileStart.getDate() - 5)
  const fertileEnd = new Date(ovulationDay)
  fertileEnd.setDate(fertileEnd.getDate() + 1)
  const fmt = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })

  return {
    results: [
      { label: 'Ovulation Date', value: fmt(ovulationDay), highlight: true },
      { label: 'Fertile Window', value: `${fmt(fertileStart)} – ${fmt(fertileEnd)}` },
      { label: 'Cycle Length', value: `${formatNumber(cycleLength, 0)} days` },
    ],
    resultText: `Ovulation around ${fmt(ovulationDay)}`,
    shareParams: { lmp: lmp.toISOString().slice(0, 10), cycleLength: String(cycleLength) },
  }
}

function computeHealthyWeight(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const height = num(inputs, 'height')
  const heightM = height / 100
  const minWeight = 18.5 * heightM * heightM
  const maxWeight = 24.9 * heightM * heightM
  const idealWeight = (minWeight + maxWeight) / 2

  return {
    results: [
      {
        label: 'Healthy Weight Range',
        value: `${formatNumber(minWeight, 1)} – ${formatNumber(maxWeight, 1)} kg`,
        highlight: true,
      },
      { label: 'Ideal Weight (midpoint)', value: `${formatNumber(idealWeight, 1)} kg` },
      { label: 'Height', value: `${formatNumber(height, 0)} cm` },
    ],
    resultText: `Healthy weight: ${formatNumber(minWeight, 1)}–${formatNumber(maxWeight, 1)} kg`,
    shareParams: { height: String(height) },
  }
}

function computeAverage(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const values = str(inputs, 'values')
    .split(',')
    .map((v) => parseFloat(v.trim()))
    .filter((v) => Number.isFinite(v))
  const sum = num(inputs, 'sum')
  const count = num(inputs, 'count')
  const total = values.length > 0 ? values.reduce((a, b) => a + b, 0) : sum
  const n = values.length > 0 ? values.length : count
  const average = n > 0 ? total / n : 0

  return {
    results: [
      { label: 'Average', value: formatNumber(average, 2), highlight: true },
      { label: 'Count', value: formatNumber(n, 0) },
      { label: 'Sum', value: formatNumber(total, 2) },
    ],
    resultText: `Average: ${formatNumber(average, 2)}`,
    shareParams: { values: str(inputs, 'values'), sum: String(sum), count: String(count) },
  }
}

function computeRatio(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const a = num(inputs, 'a')
  const b = num(inputs, 'b')
  const divisor = gcd(a, b)
  const simplifiedA = a / divisor
  const simplifiedB = b / divisor
  const decimal = b !== 0 ? a / b : 0

  return {
    results: [
      { label: 'Simplified Ratio', value: `${formatNumber(simplifiedA, 0)} : ${formatNumber(simplifiedB, 0)}`, highlight: true },
      { label: 'Decimal', value: formatNumber(decimal, 4) },
      { label: 'Percentage (A of total)', value: formatPercent(a + b !== 0 ? (a / (a + b)) * 100 : 0) },
    ],
    resultText: `Ratio ${formatNumber(a, 0)}:${formatNumber(b, 0)} = ${formatNumber(simplifiedA, 0)}:${formatNumber(simplifiedB, 0)}`,
    shareParams: { a: String(a), b: String(b) },
  }
}

function computeFraction(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const numerator = num(inputs, 'numerator')
  const denominator = num(inputs, 'denominator')
  const decimal = denominator !== 0 ? numerator / denominator : 0
  const divisor = gcd(numerator, denominator)

  return {
    results: [
      { label: 'Decimal', value: formatNumber(decimal, 4), highlight: true },
      { label: 'Percentage', value: formatPercent(decimal * 100) },
      { label: 'Simplified', value: `${formatNumber(numerator / divisor, 0)} / ${formatNumber(denominator / divisor, 0)}` },
    ],
    resultText: `${numerator}/${denominator} = ${formatNumber(decimal, 4)} (${formatPercent(decimal * 100)})`,
    shareParams: { numerator: String(numerator), denominator: String(denominator) },
  }
}

function computeGPA(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const totalPoints = num(inputs, 'totalPoints')
  const totalCredits = num(inputs, 'totalCredits')
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0

  return {
    results: [
      { label: 'GPA', value: formatNumber(gpa, 2), highlight: true },
      { label: 'Grade Points', value: formatNumber(totalPoints, 1) },
      { label: 'Credits', value: formatNumber(totalCredits, 0) },
    ],
    resultText: `GPA: ${formatNumber(gpa, 2)}`,
    shareParams: { totalPoints: String(totalPoints), totalCredits: String(totalCredits) },
  }
}

function computeCGPA(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const semesters = str(inputs, 'gpas')
    .split(',')
    .map((v) => parseFloat(v.trim()))
    .filter((v) => Number.isFinite(v))
  const cgpa = semesters.length > 0 ? semesters.reduce((a, b) => a + b, 0) / semesters.length : num(inputs, 'cgpa')

  return {
    results: [
      { label: 'CGPA', value: formatNumber(cgpa, 2), highlight: true },
      { label: 'Semesters', value: formatNumber(semesters.length || 1, 0) },
      { label: 'Percentage (approx.)', value: formatPercent(cgpa * 9.5) },
    ],
    resultText: `CGPA: ${formatNumber(cgpa, 2)}`,
    shareParams: { gpas: str(inputs, 'gpas') },
  }
}

function computeProfitMargin(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const revenue = num(inputs, 'revenue')
  const cost = num(inputs, 'cost')
  const profit = revenue - cost
  const margin = revenue !== 0 ? (profit / revenue) * 100 : 0
  const markup = cost !== 0 ? (profit / cost) * 100 : 0

  return {
    results: [
      { label: 'Profit Margin', value: formatPercent(margin), highlight: true },
      { label: 'Net Profit', value: formatIndianCurrency(profit) },
      { label: 'Markup', value: formatPercent(markup) },
      { label: 'Revenue', value: formatIndianCurrency(revenue) },
    ],
    resultText: `Profit margin: ${formatPercent(margin)}`,
    shareParams: { revenue: String(revenue), cost: String(cost) },
  }
}

function computeDiscount(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const original = num(inputs, 'original')
  const discount = num(inputs, 'discount')
  const { result } = calculatePercentage(original, discount, 'of')
  const finalPrice = original - result

  return {
    results: [
      { label: 'Final Price', value: formatIndianCurrency(finalPrice), highlight: true },
      { label: 'You Save', value: formatIndianCurrency(result) },
      { label: 'Discount', value: formatPercent(discount) },
    ],
    resultText: `Price after ${discount}% off: ${formatIndianCurrency(finalPrice)}`,
    shareParams: { original: String(original), discount: String(discount) },
  }
}

function computeCommission(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const sales = num(inputs, 'sales')
  const rate = num(inputs, 'rate')
  const { result: commission } = calculatePercentage(sales, rate, 'of')

  return {
    results: [
      { label: 'Commission', value: formatIndianCurrency(commission), highlight: true },
      { label: 'Sales Amount', value: formatIndianCurrency(sales) },
      { label: 'Rate', value: formatPercent(rate) },
    ],
    resultText: `Commission: ${formatIndianCurrency(commission)} (${rate}%)`,
    shareParams: { sales: String(sales), rate: String(rate) },
  }
}

function computeSalesTax(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const amount = num(inputs, 'amount')
  const rate = num(inputs, 'rate')
  const { base, gst, total } = calculateGST(amount, rate, false)

  return {
    results: [
      { label: 'Total with Tax', value: formatIndianCurrency(total), highlight: true },
      { label: 'Tax Amount', value: formatIndianCurrency(gst) },
      { label: 'Base Amount', value: formatIndianCurrency(base) },
    ],
    resultText: `Total with ${rate}% tax: ${formatIndianCurrency(total)}`,
    shareParams: { amount: String(amount), rate: String(rate) },
  }
}

function computeMarkup(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const cost = num(inputs, 'cost')
  const markup = num(inputs, 'markup')
  const { result: selling } = calculatePercentage(cost, markup, 'change')
  const profit = selling - cost
  const margin = selling !== 0 ? (profit / selling) * 100 : 0

  return {
    results: [
      { label: 'Selling Price', value: formatIndianCurrency(selling), highlight: true },
      { label: 'Profit', value: formatIndianCurrency(profit) },
      { label: 'Profit Margin', value: formatPercent(margin) },
    ],
    resultText: `Selling price: ${formatIndianCurrency(selling)} (${markup}% markup)`,
    shareParams: { cost: String(cost), markup: String(markup) },
  }
}

function computeHRA(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const basic = num(inputs, 'basic')
  const hraReceived = num(inputs, 'hraReceived')
  const rentPaid = num(inputs, 'rentPaid')
  const isMetro = str(inputs, 'metro', 'yes') === 'yes'
  const tenPercentBasic = basic * 0.1
  const percentBasic = basic * (isMetro ? 0.5 : 0.4)
  const excessRent = Math.max(0, rentPaid - tenPercentBasic)
  const exemption = Math.min(hraReceived, excessRent, percentBasic)

  return {
    results: [
      { label: 'HRA Exemption', value: formatIndianCurrency(exemption), highlight: true },
      { label: 'Taxable HRA', value: formatIndianCurrency(Math.max(0, hraReceived - exemption)) },
      { label: 'HRA Received', value: formatIndianCurrency(hraReceived) },
    ],
    resultText: `HRA exemption: ${formatIndianCurrency(exemption)}`,
    shareParams: { basic: String(basic), hraReceived: String(hraReceived), rentPaid: String(rentPaid) },
  }
}

function computeTip(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const bill = num(inputs, 'bill')
  const tipPercent = num(inputs, 'tipPercent')
  const people = num(inputs, 'people', 1)
  const { result: tipAmount } = calculatePercentage(bill, tipPercent, 'of')
  const total = bill + tipAmount
  const perPerson = people > 0 ? total / people : total

  return {
    results: [
      { label: 'Tip Amount', value: formatIndianCurrency(tipAmount), highlight: true },
      { label: 'Total Bill', value: formatIndianCurrency(total) },
      { label: 'Per Person', value: formatIndianCurrency(perPerson), sublabel: `${formatNumber(people, 0)} people` },
    ],
    resultText: `Tip: ${formatIndianCurrency(tipAmount)} (${tipPercent}%)`,
    shareParams: { bill: String(bill), tipPercent: String(tipPercent), people: String(people) },
  }
}

function computeEmployeeSalary(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const ctc = num(inputs, 'ctc')
  const basicPercent = num(inputs, 'basicPercent', 40)
  const hraPercent = num(inputs, 'hraPercent', 50)
  const result = calculateSalary(ctc, basicPercent, hraPercent)

  return {
    results: [
      { label: 'Monthly In-Hand', value: formatIndianCurrency(result.netMonthly), highlight: true },
      { label: 'Annual In-Hand', value: formatIndianCurrency(result.netAnnual) },
      { label: 'Monthly Basic', value: formatIndianCurrency(result.basic / 12) },
      { label: 'Monthly HRA', value: formatIndianCurrency(result.hra / 12) },
      { label: 'Monthly PF', value: formatIndianCurrency(result.pf) },
    ],
    resultText: `In-hand salary: ${formatIndianCurrency(result.netMonthly)}/month`,
    shareParams: { ctc: String(ctc), basicPercent: String(basicPercent), hraPercent: String(hraPercent) },
  }
}

function computeAttendance(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const present = num(inputs, 'present')
  const total = num(inputs, 'total')
  const percent = total > 0 ? (present / total) * 100 : 0
  const required = num(inputs, 'required', 75)
  const status = percent >= required ? 'Eligible' : 'Shortfall'

  return {
    results: [
      { label: 'Attendance', value: formatPercent(percent), highlight: true },
      { label: 'Days Present', value: formatNumber(present, 0) },
      { label: 'Total Days', value: formatNumber(total, 0) },
      { label: 'Status', value: status, sublabel: `Min ${required}% required` },
    ],
    resultText: `Attendance: ${formatPercent(percent)}`,
    shareParams: { present: String(present), total: String(total) },
  }
}

function computeGrade(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const obtained = num(inputs, 'obtained')
  const maximum = num(inputs, 'maximum')
  const percent = maximum > 0 ? (obtained / maximum) * 100 : 0
  const grade = letterGrade(percent)

  return {
    results: [
      { label: 'Grade', value: grade, highlight: true },
      { label: 'Percentage', value: formatPercent(percent) },
      { label: 'Marks', value: `${formatNumber(obtained, 0)} / ${formatNumber(maximum, 0)}` },
    ],
    resultText: `Grade: ${grade} (${formatPercent(percent)})`,
    shareParams: { obtained: String(obtained), maximum: String(maximum) },
  }
}

function computeMarksPercentage(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const obtained = num(inputs, 'obtained')
  const total = num(inputs, 'total')
  const percent = total > 0 ? (obtained / total) * 100 : 0

  return {
    results: [
      { label: 'Percentage', value: formatPercent(percent), highlight: true },
      { label: 'Marks Obtained', value: formatNumber(obtained, 0) },
      { label: 'Total Marks', value: formatNumber(total, 0) },
    ],
    resultText: `Marks: ${formatPercent(percent)}`,
    shareParams: { obtained: String(obtained), total: String(total) },
  }
}

function computeDateDifference(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const start = parseInputDate(str(inputs, 'startDate'))
  const end = parseInputDate(str(inputs, 'endDate'))
  const age = calculateAge(start, end)

  return {
    results: [
      {
        label: 'Difference',
        value: `${age.years}y ${age.months}m ${age.days}d`,
        highlight: true,
      },
      { label: 'Total Days', value: formatNumber(age.totalDays, 0) },
      { label: 'Total Weeks', value: formatNumber(age.totalWeeks, 0) },
      { label: 'Total Months', value: formatNumber(age.totalMonths, 0) },
    ],
    resultText: `${age.totalDays} days between dates`,
    shareParams: { startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10) },
  }
}

function computeTimeDuration(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const startHour = num(inputs, 'startHour')
  const startMinute = num(inputs, 'startMinute')
  const endHour = num(inputs, 'endHour')
  const endMinute = num(inputs, 'endMinute')
  let startMins = startHour * 60 + startMinute
  let endMins = endHour * 60 + endMinute
  if (endMins < startMins) endMins += 24 * 60
  const diff = endMins - startMins
  const hours = Math.floor(diff / 60)
  const minutes = diff % 60

  return {
    results: [
      { label: 'Duration', value: `${hours}h ${minutes}m`, highlight: true },
      { label: 'Total Minutes', value: formatNumber(diff, 0) },
      { label: 'Decimal Hours', value: formatNumber(diff / 60, 2) },
    ],
    resultText: `Duration: ${hours} hours ${minutes} minutes`,
    shareParams: {
      startHour: String(startHour),
      startMinute: String(startMinute),
      endHour: String(endHour),
      endMinute: String(endMinute),
    },
  }
}

function computeGratuity(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const salary = num(inputs, 'salary')
  const years = num(inputs, 'years')
  const gratuity = (15 * salary * years) / 26

  return {
    results: [
      { label: 'Gratuity Amount', value: formatIndianCurrency(gratuity), highlight: true },
      { label: 'Last Drawn Salary', value: formatIndianCurrency(salary) },
      { label: 'Years of Service', value: `${formatNumber(years, 0)} years` },
    ],
    resultText: `Gratuity: ${formatIndianCurrency(gratuity)}`,
    shareParams: { salary: String(salary), years: String(years) },
  }
}

function computeBreakeven(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const fixedCosts = num(inputs, 'fixedCosts')
  const price = num(inputs, 'price')
  const variableCost = num(inputs, 'variableCost')
  const contribution = price - variableCost
  const units = contribution > 0 ? fixedCosts / contribution : 0
  const revenue = units * price

  return {
    results: [
      { label: 'Break-even Units', value: formatNumber(units, 0), highlight: true },
      { label: 'Break-even Revenue', value: formatIndianCurrency(revenue) },
      { label: 'Contribution Margin', value: formatIndianCurrency(contribution) },
    ],
    resultText: `Break-even at ${formatNumber(units, 0)} units`,
    shareParams: { fixedCosts: String(fixedCosts), price: String(price), variableCost: String(variableCost) },
  }
}

function computeBMIWrapper(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const weight = num(inputs, 'weight')
  const height = num(inputs, 'height')
  const { bmi, category, color } = calculateBMI(weight, height)

  return {
    results: [
      { label: 'BMI', value: formatNumber(bmi, 1), highlight: true },
      { label: 'Category', value: category },
    ],
    resultText: `BMI: ${formatNumber(bmi, 1)} (${category})`,
    shareParams: { weight: String(weight), height: String(height) },
    chartData: [{ name: category, value: Math.round(bmi * 10) / 10, color }],
  }
}

function computeAgeWrapper(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const birth = parseInputDate(str(inputs, 'birthDate'))
  const target = parseInputDate(str(inputs, 'targetDate', new Date().toISOString().slice(0, 10)))
  const age = calculateAge(birth, target)

  return {
    results: [
      {
        label: 'Age',
        value: `${age.years} years, ${age.months} months, ${age.days} days`,
        highlight: true,
      },
      { label: 'Total Days', value: formatNumber(age.totalDays, 0) },
    ],
    resultText: `Age: ${age.years}y ${age.months}m ${age.days}d`,
    shareParams: {
      birthDate: birth.toISOString().slice(0, 10),
      targetDate: target.toISOString().slice(0, 10),
    },
  }
}

function computeGSTWrapper(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const amount = num(inputs, 'amount')
  const rate = num(inputs, 'rate')
  const isInclusive = str(inputs, 'inclusive', 'no') === 'yes'
  const { base, gst, total } = calculateGST(amount, rate, isInclusive)

  return {
    results: [
      { label: 'Total', value: formatIndianCurrency(total), highlight: true },
      { label: 'GST', value: formatIndianCurrency(gst) },
      { label: 'Base', value: formatIndianCurrency(base) },
    ],
    resultText: `GST ${isInclusive ? 'inclusive' : 'exclusive'} total: ${formatIndianCurrency(total)}`,
    shareParams: { amount: String(amount), rate: String(rate), inclusive: isInclusive ? 'yes' : 'no' },
  }
}

function computeSIPWrapper(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const monthly = num(inputs, 'monthly')
  const rate = num(inputs, 'rate')
  const years = num(inputs, 'years')
  const { invested, returns, total } = calculateSIP(monthly, rate, years)

  return {
    results: [
      { label: 'Maturity Value', value: formatIndianCurrency(total), highlight: true },
      { label: 'Invested', value: formatIndianCurrency(invested) },
      { label: 'Returns', value: formatIndianCurrency(returns) },
    ],
    resultText: `SIP maturity: ${formatIndianCurrency(total)}`,
    shareParams: { monthly: String(monthly), rate: String(rate), years: String(years) },
    chartData: [
      { name: 'Invested', value: Math.round(invested), color: '#3b82f6' },
      { name: 'Returns', value: Math.round(returns), color: '#22c55e' },
    ],
  }
}

function computeStepUpSIP(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const monthly = num(inputs, 'monthly')
  const stepUp = num(inputs, 'stepUp')
  const rate = num(inputs, 'rate')
  const years = num(inputs, 'years')
  const { invested, returns, total, finalMonthly } = calculateStepUpSIP(monthly, stepUp, rate, years)
  const plainSip = calculateSIP(monthly, rate, years)
  const extraGain = total - plainSip.total

  return {
    results: [
      { label: 'Maturity Value', value: formatIndianCurrency(total), highlight: true },
      { label: 'Total Invested', value: formatIndianCurrency(invested) },
      { label: 'Wealth Gained', value: formatIndianCurrency(returns) },
      { label: 'Final Monthly SIP', value: formatIndianCurrency(finalMonthly) },
      {
        label: 'vs Plain SIP',
        value: extraGain >= 0 ? `+${formatIndianCurrency(extraGain)} more` : formatIndianCurrency(extraGain),
        sublabel: `Plain SIP at ${formatIndianCurrency(monthly)}/mo`,
      },
    ],
    resultText: `Step-up SIP maturity: ${formatIndianCurrency(total)} (invested ${formatIndianCurrency(invested)})`,
    shareParams: {
      monthly: String(monthly),
      stepUp: String(stepUp),
      rate: String(rate),
      years: String(years),
    },
    chartData: [
      { name: 'Invested', value: Math.round(invested), color: '#3b82f6' },
      { name: 'Returns', value: Math.round(returns), color: '#22c55e' },
    ],
  }
}

function computeStockAverage(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const lots = [
    { qty: num(inputs, 'qty1'), price: num(inputs, 'price1') },
    { qty: num(inputs, 'qty2'), price: num(inputs, 'price2') },
    { qty: num(inputs, 'qty3'), price: num(inputs, 'price3') },
  ]
  const { totalQty, totalCost, averagePrice, lotCount } = calculateStockAverage(lots)

  if (lotCount === 0 || totalQty <= 0) {
    return {
      results: [{ label: 'Average Price', value: '—', highlight: true }],
      resultText: 'Enter at least one purchase with quantity and price',
    }
  }

  const lotBreakdown = lots
    .filter((l) => l.qty > 0 && l.price > 0)
    .map((l, i) => ({
      name: `Lot ${i + 1}`,
      value: Math.round(l.qty * l.price),
      color: ['#3b82f6', '#8b5cf6', '#f59e0b'][i] ?? '#64748b',
    }))

  return {
    results: [
      { label: 'Average Buy Price', value: formatIndianCurrency(averagePrice), highlight: true },
      { label: 'Total Shares', value: formatNumber(totalQty, 0) },
      { label: 'Total Investment', value: formatIndianCurrency(totalCost) },
      { label: 'Purchases', value: String(lotCount) },
    ],
    resultText: `Average price: ${formatIndianCurrency(averagePrice)} for ${formatNumber(totalQty, 0)} shares`,
    shareParams: {
      qty1: String(num(inputs, 'qty1')),
      price1: String(num(inputs, 'price1')),
      qty2: String(num(inputs, 'qty2')),
      price2: String(num(inputs, 'price2')),
      qty3: String(num(inputs, 'qty3')),
      price3: String(num(inputs, 'price3')),
    },
    chartData: lotBreakdown.length > 1 ? lotBreakdown : undefined,
  }
}

function computeSalaryWrapper(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  return computeEmployeeSalary(inputs)
}

function computePercentageWrapper(inputs: Record<string, number | string>): ReturnType<ComputeFn> {
  const value = num(inputs, 'value')
  const percent = num(inputs, 'percent')
  const mode = str(inputs, 'mode', 'of') as 'of' | 'change' | 'find'
  const { result } = calculatePercentage(value, percent, mode)

  return {
    results: [{ label: 'Result', value: formatNumber(result, 2), highlight: true }],
    resultText: `Result: ${formatNumber(result, 2)}`,
    shareParams: { value: String(value), percent: String(percent), mode },
  }
}

export const computeRegistry: Record<string, ComputeFn> = {
  emi: (inputs) => computeLoan(inputs, 'EMI'),
  loan: (inputs) => computeLoan(inputs, 'Loan'),
  'home-loan': (inputs) => computeLoan(inputs, 'Home Loan'),
  'personal-loan': (inputs) => computeLoan(inputs, 'Personal Loan'),
  'car-loan': (inputs) => computeLoan(inputs, 'Car Loan'),
  mortgage: (inputs) => computeLoan(inputs, 'Mortgage'),
  'compound-interest': computeCompoundInterest,
  'simple-interest': computeSimpleInterest,
  fd: computeFD,
  rd: computeRD,
  ppf: computePPF,
  epf: computeEPF,
  inflation: computeInflation,
  roi: computeROI,
  cagr: computeCAGR,
  retirement: computeRetirement,
  'emergency-fund': computeEmergencyFund,
  bmr: computeBMR,
  calories: computeCalories,
  'body-fat': computeBodyFat,
  'water-intake': computeWaterIntake,
  'pregnancy-due-date': computePregnancyDueDate,
  ovulation: computeOvulation,
  'healthy-weight': computeHealthyWeight,
  average: computeAverage,
  ratio: computeRatio,
  fraction: computeFraction,
  gpa: computeGPA,
  cgpa: computeCGPA,
  'profit-margin': computeProfitMargin,
  discount: computeDiscount,
  commission: computeCommission,
  'sales-tax': computeSalesTax,
  markup: computeMarkup,
  hra: computeHRA,
  tip: computeTip,
  'employee-salary': computeEmployeeSalary,
  attendance: computeAttendance,
  grade: computeGrade,
  'marks-percentage': computeMarksPercentage,
  'date-difference': computeDateDifference,
  'time-duration': computeTimeDuration,
  gratuity: computeGratuity,
  breakeven: computeBreakeven,
  bmi: computeBMIWrapper,
  age: computeAgeWrapper,
  gst: computeGSTWrapper,
  sip: computeSIPWrapper,
  'step-up-sip': computeStepUpSIP,
  'stock-average': computeStockAverage,
  salary: computeSalaryWrapper,
  percentage: computePercentageWrapper,
}

export function runCompute(
  computeId: string,
  inputs: Record<string, number | string>,
): ReturnType<ComputeFn> {
  const fn = computeRegistry[computeId]
  if (!fn) {
    return {
      results: [{ label: 'Error', value: `Unknown calculator: ${computeId}`, highlight: true }],
      resultText: `Calculator "${computeId}" not found`,
    }
  }
  return fn(inputs)
}
