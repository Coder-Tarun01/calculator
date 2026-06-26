import { Suspense } from 'react'
import { useLocation, Navigate } from 'react-router-dom'
import { getCalculatorBySlug } from '@/data/calculators'
import { CalculatorPageSkeleton } from '@/components/Skeleton'

export function CalculatorPage() {
  const { pathname } = useLocation()
  const slug = pathname.replace(/^\//, '')
  const calc = getCalculatorBySlug(slug)

  if (!calc) return <Navigate to="/" replace />

  const Component = calc.component

  return (
    <Suspense fallback={<CalculatorPageSkeleton />}>
      <Component />
    </Suspense>
  )
}
