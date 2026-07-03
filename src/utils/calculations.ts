export function calculateEMI(principal: number, annualRate: number, years: number) {
  const monthlyRate = annualRate / 12 / 100
  const months = years * 12
  if (principal <= 0 || months <= 0) {
    return { emi: 0, totalPayment: 0, totalInterest: 0, schedule: [] }
  }
  if (monthlyRate === 0) {
    const emi = principal / months
    return {
      emi,
      totalPayment: principal,
      totalInterest: 0,
      schedule: Array.from({ length: months }, (_, i) => ({
        month: i + 1,
        payment: emi,
        principal: emi,
        interest: 0,
        balance: principal - emi * (i + 1),
      })),
    }
  }
  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1)
  const totalPayment = emi * months
  const totalInterest = totalPayment - principal

  let balance = principal
  const schedule = []
  for (let m = 1; m <= months; m++) {
    const interest = balance * monthlyRate
    const principalPaid = emi - interest
    balance -= principalPaid
    schedule.push({
      month: m,
      payment: emi,
      principal: principalPaid,
      interest,
      balance: Math.max(0, balance),
    })
  }

  return { emi, totalPayment, totalInterest, schedule }
}

export function calculateSIP(monthlyInvestment: number, annualReturn: number, years: number) {
  const monthlyRate = annualReturn / 12 / 100
  const months = years * 12
  if (monthlyInvestment <= 0 || months <= 0) {
    return { invested: 0, returns: 0, total: 0, growth: [] }
  }

  const total =
    monthlyRate === 0
      ? monthlyInvestment * months
      : monthlyInvestment *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate)

  const invested = monthlyInvestment * months
  const returns = total - invested

  const growth = []
  let accumulated = 0
  for (let m = 1; m <= months; m++) {
    accumulated =
      monthlyRate === 0
        ? monthlyInvestment * m
        : monthlyInvestment *
            ((Math.pow(1 + monthlyRate, m) - 1) / monthlyRate) *
            (1 + monthlyRate)
    if (m % 12 === 0 || m === months) {
      growth.push({
        year: Math.ceil(m / 12),
        invested: monthlyInvestment * m,
        value: accumulated,
      })
    }
  }

  return { invested, returns, total: accumulated, growth }
}

/** SIP with annual increase in monthly contribution (step-up % per year). */
export function calculateStepUpSIP(
  initialMonthly: number,
  annualStepUpPercent: number,
  annualReturn: number,
  years: number,
) {
  const monthlyRate = annualReturn / 12 / 100
  const totalMonths = years * 12
  if (initialMonthly <= 0 || totalMonths <= 0) {
    return { invested: 0, returns: 0, total: 0, growth: [], finalMonthly: initialMonthly }
  }

  let balance = 0
  let totalInvested = 0
  let currentMonthly = initialMonthly
  const growth: { year: number; invested: number; value: number; monthly: number }[] = []

  for (let m = 1; m <= totalMonths; m++) {
    if (m > 1 && (m - 1) % 12 === 0) {
      currentMonthly *= 1 + annualStepUpPercent / 100
    }
    if (monthlyRate === 0) {
      balance += currentMonthly
    } else {
      balance = balance * (1 + monthlyRate) + currentMonthly
    }
    totalInvested += currentMonthly

    if (m % 12 === 0 || m === totalMonths) {
      growth.push({
        year: Math.ceil(m / 12),
        invested: totalInvested,
        value: balance,
        monthly: currentMonthly,
      })
    }
  }

  return {
    invested: totalInvested,
    returns: balance - totalInvested,
    total: balance,
    growth,
    finalMonthly: currentMonthly,
  }
}

/** Weighted average buy price across multiple stock purchases. */
export function calculateStockAverage(lots: { qty: number; price: number }[]) {
  let totalQty = 0
  let totalCost = 0
  const validLots = lots.filter((lot) => lot.qty > 0 && lot.price > 0)

  for (const lot of validLots) {
    totalQty += lot.qty
    totalCost += lot.qty * lot.price
  }

  const averagePrice = totalQty > 0 ? totalCost / totalQty : 0
  return { totalQty, totalCost, averagePrice, lotCount: validLots.length }
}

export function calculateGST(amount: number, rate: number, isInclusive: boolean) {
  if (amount <= 0) return { base: 0, gst: 0, total: 0 }
  if (isInclusive) {
    const base = amount / (1 + rate / 100)
    const gst = amount - base
    return { base, gst, total: amount }
  }
  const gst = amount * (rate / 100)
  return { base: amount, gst, total: amount + gst }
}

export function calculateBMI(weightKg: number, heightCm: number) {
  if (weightKg <= 0 || heightCm <= 0) {
    return { bmi: 0, category: '—', color: '#94a3b8' }
  }
  const heightM = heightCm / 100
  const bmi = weightKg / (heightM * heightM)
  let category = 'Normal'
  let color = '#22c55e'
  if (bmi < 18.5) {
    category = 'Underweight'
    color = '#3b82f6'
  } else if (bmi < 25) {
    category = 'Normal'
    color = '#22c55e'
  } else if (bmi < 30) {
    category = 'Overweight'
    color = '#f59e0b'
  } else {
    category = 'Obese'
    color = '#ef4444'
  }
  return { bmi, category, color }
}

export function calculateAge(birthDate: Date, targetDate: Date = new Date()) {
  let years = targetDate.getFullYear() - birthDate.getFullYear()
  let months = targetDate.getMonth() - birthDate.getMonth()
  let days = targetDate.getDate() - birthDate.getDate()

  if (days < 0) {
    months--
    const prevMonth = new Date(targetDate.getFullYear(), targetDate.getMonth(), 0)
    days += prevMonth.getDate()
  }
  if (months < 0) {
    years--
    months += 12
  }

  const totalDays = Math.floor(
    (targetDate.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24),
  )
  const totalWeeks = Math.floor(totalDays / 7)
  const totalMonths = years * 12 + months

  return { years, months, days, totalDays, totalWeeks, totalMonths }
}

export function calculateSalary(ctc: number, basicPercent: number, hraPercent: number) {
  const basic = (ctc * basicPercent) / 100
  const hra = (basic * hraPercent) / 100
  const pf = Math.min(basic * 0.12, 1800) * 2
  const professionalTax = 200
  const gross = basic + hra
  const deductions = pf + professionalTax
  const netMonthly = (ctc - deductions * 12) / 12

  return {
    basic,
    hra,
    gross: gross / 12,
    pf,
    professionalTax,
    totalDeductions: deductions,
    netMonthly,
    netAnnual: netMonthly * 12,
  }
}

export function calculatePercentage(value: number, percent: number, mode: 'of' | 'change' | 'find') {
  if (mode === 'of') {
    return { result: (value * percent) / 100, formula: `${percent}% of ${value}` }
  }
  if (mode === 'change') {
    return {
      result: value + (value * percent) / 100,
      formula: `${value} increased by ${percent}%`,
    }
  }
  // find percent: value is part, percent is whole
  return {
    result: percent !== 0 ? (value / percent) * 100 : 0,
    formula: `${value} is what % of ${percent}`,
  }
}
