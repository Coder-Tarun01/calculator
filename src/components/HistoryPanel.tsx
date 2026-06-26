import { Link } from 'react-router-dom'
import { Clock, Trash2 } from 'lucide-react'
import { useHistory } from '@/contexts/AppContext'
import { HistoryEmptyState } from '@/components/EmptyState'

export function HistoryPanel() {
  const { history, clearHistory } = useHistory()

  if (history.length === 0) return <HistoryEmptyState />

  return (
    <section className="card p-6" aria-labelledby="history-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="history-heading" className="text-lg font-semibold flex items-center gap-2">
          <Clock className="w-5 h-5 text-slate-400" />
          Calculation History
        </h2>
        <button
          type="button"
          onClick={clearHistory}
          className="text-sm text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
      </div>
      <ul className="space-y-3 max-h-64 overflow-y-auto">
        {history.slice(0, 10).map((entry) => (
          <li key={entry.id}>
            <Link
              to={`/${entry.calculatorSlug}`}
              className="block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <p className="text-sm font-medium">{entry.calculatorName}</p>
              <p className="text-xs text-slate-500 mt-1">
                {new Date(entry.timestamp).toLocaleString()} ·{' '}
                {Object.values(entry.results).slice(0, 2).join(' · ')}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
