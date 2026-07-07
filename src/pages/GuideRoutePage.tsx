import { useParams, Navigate } from 'react-router-dom'
import { getGuideBySlug } from '@/data/guides/registry'
import { GuideDetailPage } from '@/pages/GuidePage'

export default function GuideRoutePage() {
  const { slug } = useParams<{ slug: string }>()
  const guide = slug ? getGuideBySlug(slug) : undefined

  if (!guide) return <Navigate to="/guides" replace />

  return <GuideDetailPage guide={guide} />
}
