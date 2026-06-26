import { useState } from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { useFeedback } from '@/contexts/AppContext'
import { useToast } from '@/contexts/AppContext'
import { trackFeedback } from '@/services/analytics'

interface FeedbackWidgetProps {
  calculatorId: string
  calculatorName: string
}

export function FeedbackWidget({ calculatorId, calculatorName }: FeedbackWidgetProps) {
  const { submitFeedback, getFeedbackFor } = useFeedback()
  const { showToast } = useToast()
  const [showComment, setShowComment] = useState(false)
  const [comment, setComment] = useState('')
  const existing = getFeedbackFor(calculatorId)
  const voted = existing.length > 0

  const vote = (helpful: boolean) => {
    submitFeedback(calculatorId, helpful, comment || undefined)
    trackFeedback(calculatorId, helpful)
    showToast('Thanks for your feedback!')
    setShowComment(false)
  }

  return (
    <section className="card p-6 no-print" aria-labelledby="feedback-heading">
      <h2 id="feedback-heading" className="text-lg font-semibold mb-2">
        Was this calculator helpful?
      </h2>
      <p className="text-sm text-slate-500 mb-4">
        Your feedback helps us improve {calculatorName}.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => vote(true)}
          disabled={voted}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            voted && existing[0]?.helpful
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/30'
              : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <ThumbsUp className="w-4 h-4" />
          Yes
        </button>
        <button
          type="button"
          onClick={() => {
            setShowComment(true)
            if (!showComment) return
            vote(false)
          }}
          disabled={voted}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            voted && !existing[0]?.helpful
              ? 'border-red-300 bg-red-50 text-red-700 dark:border-red-700 dark:bg-red-950/30'
              : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <ThumbsDown className="w-4 h-4" />
          No
        </button>
      </div>
      {showComment && !voted && (
        <div className="mt-4 space-y-2">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us how we can improve (optional)"
            rows={2}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm resize-none"
          />
          <button
            type="button"
            onClick={() => vote(false)}
            className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            Submit feedback
          </button>
        </div>
      )}
    </section>
  )
}
