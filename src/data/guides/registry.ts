import { calculators, getCalculatorById } from '@/data/calculators'
import { getCategoryById } from '@/data/categories'
import { GUIDE_META_BY_CALCULATOR_ID } from './guide-meta'
import { allGuideContent } from './content'
import { VADDI_GUIDE } from './standalone-vaddi-guide'
import type { Guide } from './types'

function buildGuides(): Guide[] {
  return calculators
    .map((calc) => {
      const meta = GUIDE_META_BY_CALCULATOR_ID[calc.id]
      const content = allGuideContent[calc.id]
      if (!meta || !content) return null

      return {
        slug: meta.slug,
        title: meta.title,
        description: meta.description,
        calculatorId: calc.id,
        calculatorSlug: calc.slug,
        calculatorName: calc.name,
        category: calc.category,
        keywords: meta.keywords,
        publishedAt: calc.addedAt,
        relatedCalculatorIds: calc.relatedIds,
        content,
      } satisfies Guide
    })
    .filter((g): g is Guide => g !== null)
}

export const guides: Guide[] = [...buildGuides(), VADDI_GUIDE]

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}

export function getGuideByCalculatorId(calculatorId: string): Guide | undefined {
  return guides.find((g) => g.calculatorId === calculatorId)
}

export function getGuidesByCategory(category: string): Guide[] {
  return guides.filter((g) => g.category === category)
}

export function getRelatedGuides(guide: Guide, limit = 6): Guide[] {
  const bySlug = new Map(guides.map((g) => [g.calculatorId, g]))
  const related = guide.relatedCalculatorIds
    .map((id) => bySlug.get(id))
    .filter((g): g is Guide => !!g && g.slug !== guide.slug)
  if (related.length >= limit) return related.slice(0, limit)

  const sameCategory = guides.filter(
    (g) => g.category === guide.category && g.slug !== guide.slug && !related.some((r) => r.slug === g.slug),
  )
  return [...related, ...sameCategory].slice(0, limit)
}

export function getGuideCategoryPath(guide: Guide): string {
  const cat = getCategoryById(guide.category)
  return `/${cat?.slug ?? guide.category}`
}

export function getCalculatorForGuide(guide: Guide) {
  return getCalculatorById(guide.calculatorId)
}
