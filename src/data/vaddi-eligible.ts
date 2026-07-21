/**
 * Calculators that support optional ₹ Vaddi (local interest) alongside % p.a.
 * Only tools where principal + tenure + interest quoting applies.
 */
export const VADDI_ELIGIBLE_IDS = new Set([
  // Loans / EMI family
  'emi',
  'loan',
  'home-loan',
  'personal-loan',
  'car-loan',
  'mortgage',
  // Interest tools
  'simple-interest',
  'compound-interest',
  // Deposit interest (compare bank % with local ₹ quotes)
  'fd',
])

export function supportsVaddi(calculatorId: string): boolean {
  return VADDI_ELIGIBLE_IDS.has(calculatorId)
}
