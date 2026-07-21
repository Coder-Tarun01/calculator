import { cn } from '@/utils/format'

export type InterestMode = 'percent' | 'vaddi'

interface InterestModeToggleProps {
  mode: InterestMode
  onChange: (mode: InterestMode) => void
  className?: string
}

export function InterestModeToggle({ mode, onChange, className }: InterestModeToggleProps) {
  return (
    <div
      className={cn(
        'inline-flex w-full sm:w-auto rounded-xl border border-slate-200 dark:border-slate-700 p-1 bg-slate-50 dark:bg-slate-800/50',
        className,
      )}
      role="tablist"
      aria-label="Interest calculation mode"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'percent'}
        onClick={() => onChange('percent')}
        className={cn(
          'flex-1 sm:flex-none px-3.5 py-2 text-sm font-medium rounded-lg transition-colors',
          mode === 'percent'
            ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
            : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300',
        )}
      >
        % per annum
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'vaddi'}
        onClick={() => onChange('vaddi')}
        className={cn(
          'flex-1 sm:flex-none px-3.5 py-2 text-sm font-medium rounded-lg transition-colors',
          mode === 'vaddi'
            ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
            : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300',
        )}
      >
        ₹ Vaddi (local)
      </button>
    </div>
  )
}
