import { useEffect, useState, useRef } from 'react'
import { useRecent, useHistory, useUsage } from '@/contexts/AppContext'
import { trackCalculatorUse } from '@/services/analytics'

export function useTrackCalculator(
  calculatorId: string,
  calculatorName: string,
  calculatorSlug: string,
  inputs: Record<string, string>,
  results: Record<string, string>,
  enabled = true,
) {
  const { addRecent } = useRecent()
  const { addHistory } = useHistory()
  const { trackUsage } = useUsage()
  const tracked = useRef(false)

  useEffect(() => {
    addRecent(calculatorId)
    trackUsage(calculatorId)
    trackCalculatorUse(calculatorId, calculatorName)
  }, [calculatorId, calculatorName, addRecent, trackUsage])

  useEffect(() => {
    if (!enabled || tracked.current) return
    const hasResults = Object.values(results).some((v) => v && v !== '0' && v !== '₹ 0' && v !== '—')
    if (!hasResults) return
    tracked.current = true
    addHistory({ calculatorId, calculatorName, calculatorSlug, inputs, results })
  }, [enabled, calculatorId, calculatorName, calculatorSlug, inputs, results, addHistory])
}

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export function useSearchParamsState(key: string, defaultValue: string): [string, (v: string) => void] {
  const [value, setValue] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get(key) ?? defaultValue
  })

  const set = (v: string) => {
    setValue(v)
    const params = new URLSearchParams(window.location.search)
    if (v) params.set(key, v)
    else params.delete(key)
    const search = params.toString()
    window.history.replaceState(null, '', search ? `?${search}` : window.location.pathname)
  }

  return [value, set]
}
