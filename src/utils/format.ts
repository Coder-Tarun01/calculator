export function formatIndianCurrency(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return '₹ 0'
  const fixed = value.toFixed(decimals)
  const [intPart, decPart] = fixed.split('.')
  const lastThree = intPart.slice(-3)
  const other = intPart.slice(0, -3)
  const formatted =
    other.replace(/\B(?=(\d{2})+(?!\d))/g, ',') +
    (other ? ',' : '') +
    lastThree
  return `₹ ${decPart ? `${formatted}.${decPart}` : formatted}`
}

export function formatNumber(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return '0'
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function formatPercent(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return '0 %'
  return `${value.toFixed(decimals)} %`
}

export function parseFormattedNumber(value: string): number {
  const cleaned = value.replace(/[₹%,\s]/g, '')
  const num = parseFloat(cleaned)
  return Number.isFinite(num) ? num : 0
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text)
}

export function getShareUrl(slug: string, params?: Record<string, string>): string {
  const base = `${window.location.origin}/${slug}`
  if (!params || Object.keys(params).length === 0) return base
  const search = new URLSearchParams(params).toString()
  return `${base}?${search}`
}

export function parseShareParams(): Record<string, string> {
  const params: Record<string, string> = {}
  new URLSearchParams(window.location.search).forEach((v, k) => {
    params[k] = v
  })
  return params
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural ?? `${singular}s`)
}
