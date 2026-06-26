import { Search, Heart, Clock, Calculator } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description: string
  action?: React.ReactNode
}

export function EmptyState({ icon: Icon = Calculator, title, description, action }: EmptyStateProps) {
  return (
    <div className="card p-10 text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
        <Icon className="w-7 h-7 text-slate-400" aria-hidden />
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function HistoryEmptyState() {
  return (
    <EmptyState
      icon={Clock}
      title="No calculations yet"
      description="Start using calculators and your recent calculations will appear here."
    />
  )
}

export function FavoritesEmptyState() {
  return (
    <EmptyState
      icon={Heart}
      title="No favorites yet"
      description="Tap the star on any calculator to save it here for quick access."
    />
  )
}

export function SearchEmptyState({ query }: { query: string }) {
  return (
    <EmptyState
      icon={Search}
      title="No calculator matched your search"
      description={`We couldn't find results for "${query}". Try a different keyword like EMI, BMI, or GST.`}
    />
  )
}
