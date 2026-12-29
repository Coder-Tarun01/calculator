import { useState, useMemo } from 'react'
import { ThumbsUp, ThumbsDown, Trash2, Download } from 'lucide-react'
import {
  useFeedback,
  useHistory,
  useSearchHistory,
  useFavorites,
  useUsage,
  useToast,
} from '@/contexts/AppContext'
import { getCalculatorById } from '@/data/calculators'

type FeedbackFilter = 'all' | 'helpful' | 'unhelpful'

export function AdminFeedbackTab() {
  const { feedback, deleteFeedback, clearFeedback } = useFeedback()
  const { history, clearHistory } = useHistory()
  const { searchHistory, clearSearchHistory } = useSearchHistory()
  const { favorites, clearFavorites } = useFavorites()
  const { usage, clearUsage } = useUsage()
  const { showToast } = useToast()

  const [filter, setFilter] = useState<FeedbackFilter>('all')

  const filtered = useMemo(() => {
    if (filter === 'helpful') return feedback.filter((f) => f.helpful)
    if (filter === 'unhelpful') return feedback.filter((f) => !f.helpful)
    return feedback
  }, [feedback, filter])

  const exportUserData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      feedback,
      history,
      searchHistory,
      favorites,
      usage,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `calcstudio-local-data-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Exported local browser data')
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-semibold">User Feedback ({feedback.length})</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Browser-stored feedback submitted via calculator pages.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {(['all', 'helpful', 'unhelpful'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                  filter === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {key}
              </button>
            ))}
            {feedback.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearFeedback()
                  showToast('Cleared all feedback')
                }}
                className="px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">No feedback entries matching this filter.</p>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((item) => {
              const calc = getCalculatorById(item.calculatorId)
              return (
                <div
                  key={`${item.calculatorId}-${item.timestamp}`}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 p-1.5 rounded-lg ${
                        item.helpful
                          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400'
                          : 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400'
                      }`}
                    >
                      {item.helpful ? <ThumbsUp className="w-4 h-4" /> : <ThumbsDown className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{calc?.name ?? item.calculatorId}</div>
                      {item.comment && (
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{item.comment}</p>
                      )}
                      <div className="text-xs text-slate-400 mt-1">
                        {new Date(item.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteFeedback(item.calculatorId, item.timestamp)
                      showToast('Feedback entry removed')
                    }}
                    title="Delete feedback"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-semibold">Local Storage Data</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Inspect or clear client-side activity stored in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={exportUserData}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Calculation History',
              count: history.length,
              onClear: () => {
                clearHistory()
                showToast('Calculation history cleared')
              },
            },
            {
              label: 'Search History',
              count: searchHistory.length,
              onClear: () => {
                clearSearchHistory()
                showToast('Search history cleared')
              },
            },
            {
              label: 'Favorites',
              count: favorites.length,
              onClear: () => {
                clearFavorites()
                showToast('Favorites cleared')
              },
            },
            {
              label: 'Tracked Tools',
              count: usage.length,
              onClear: () => {
                clearUsage()
                showToast('Usage stats cleared')
              },
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
                <div className="text-2xl font-bold mt-0.5">{stat.count}</div>
              </div>
              <button
                type="button"
                onClick={stat.onClear}
                disabled={stat.count === 0}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-30"
              >
                Clear
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
