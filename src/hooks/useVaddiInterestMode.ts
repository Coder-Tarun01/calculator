import { useMemo, useState, useCallback } from 'react'
import type { InterestMode } from '@/components/calculators/InterestModeToggle'
import { calculateVaddiInterest, type VaddiPeriod, type VaddiResult } from '@/utils/vaddi-calculations'
import {
  buildVaddiChartData,
  buildVaddiResultItems,
  buildVaddiResultText,
} from '@/components/calculators/VaddiInterestPanel'

interface UseVaddiInterestModeOptions {
  principal: number
  durationMonths: number
  /** Defaults to percent so existing SEO / share paths stay primary */
  defaultMode?: InterestMode
}

export function useVaddiInterestMode({
  principal,
  durationMonths,
  defaultMode = 'percent',
}: UseVaddiInterestModeOptions) {
  const [interestMode, setInterestMode] = useState<InterestMode>(defaultMode)
  const [vaddiRupees, setVaddiRupees] = useState(2)
  const [vaddiPeriod, setVaddiPeriod] = useState<VaddiPeriod>('month')

  const isVaddi = interestMode === 'vaddi'
  const months = Math.max(1, Math.round(durationMonths))

  const vaddiResult: VaddiResult = useMemo(
    () =>
      calculateVaddiInterest({
        principal,
        rupeesPerHundred: vaddiRupees,
        period: vaddiPeriod,
        durationMonths: months,
      }),
    [principal, vaddiRupees, vaddiPeriod, months],
  )

  const resetVaddi = useCallback(() => {
    setInterestMode('percent')
    setVaddiRupees(2)
    setVaddiPeriod('month')
  }, [])

  return {
    interestMode,
    setInterestMode,
    isVaddi,
    vaddiRupees,
    setVaddiRupees,
    vaddiPeriod,
    setVaddiPeriod,
    vaddiResult,
    vaddiResultItems: buildVaddiResultItems(principal, vaddiResult),
    vaddiChartData: buildVaddiChartData(principal, vaddiResult),
    vaddiResultText: buildVaddiResultText(vaddiResult),
    resetVaddi,
  }
}
