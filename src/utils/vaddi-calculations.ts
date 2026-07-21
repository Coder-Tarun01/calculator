/** Indian local “Vaddi” interest: ₹ per ₹100 principal per period (simple). */

export type VaddiPeriod = 'month' | 'year'

export interface VaddiInput {
  principal: number
  /** Rupees charged per ₹100 of principal for the selected period */
  rupeesPerHundred: number
  period: VaddiPeriod
  durationMonths: number
}

export interface VaddiResult {
  monthlyInterest: number
  totalInterest: number
  totalPayable: number
  /** Approximate equivalent simple annual rate (% p.a.) for comparison only */
  equivalentAnnualPercent: number
}

export function calculateVaddiInterest(input: VaddiInput): VaddiResult {
  const { principal, rupeesPerHundred, period, durationMonths } = input

  if (principal <= 0 || durationMonths <= 0 || rupeesPerHundred < 0) {
    return {
      monthlyInterest: 0,
      totalInterest: 0,
      totalPayable: Math.max(0, principal),
      equivalentAnnualPercent: 0,
    }
  }

  const monthlyInterest =
    period === 'month'
      ? (principal / 100) * rupeesPerHundred
      : ((principal / 100) * rupeesPerHundred) / 12

  const totalInterest = monthlyInterest * durationMonths
  const equivalentAnnualPercent =
    principal > 0 ? (monthlyInterest * 12 * 100) / principal : 0

  return {
    monthlyInterest,
    totalInterest,
    totalPayable: principal + totalInterest,
    equivalentAnnualPercent,
  }
}
