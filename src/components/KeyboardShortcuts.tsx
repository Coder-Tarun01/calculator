import { useEffect, useState, useCallback } from 'react'
import { Keyboard } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const SHORTCUTS = [
  { keys: ['/', 'Ctrl', 'K'], action: 'Focus search' },
  { keys: ['Esc'], action: 'Close search / dialog' },
  { keys: ['↑', '↓'], action: 'Navigate search results' },
  { keys: ['Enter'], action: 'Open selected calculator' },
]

export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)

  const focusSearch = useCallback(() => {
    const input = document.querySelector<HTMLInputElement>('input[aria-label="Search calculators"]')
    input?.focus()
    input?.select()
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const inInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable

      if (e.key === '?' && !inInput) {
        e.preventDefault()
        setOpen(true)
        return
      }

      if (e.key === 'Escape') {
        setOpen(false)
        return
      }

      if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !inInput) {
        e.preventDefault()
        focusSearch()
        return
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [focusSearch])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-500 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        aria-label="Keyboard shortcuts"
      >
        <Keyboard className="w-3.5 h-3.5" />
        <kbd className="font-mono">?</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/50"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal
            aria-labelledby="shortcuts-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="card p-6 w-full max-w-md shadow-2xl"
            >
              <h2 id="shortcuts-title" className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Keyboard className="w-5 h-5" /> Keyboard Shortcuts
              </h2>
              <ul className="space-y-3">
                {SHORTCUTS.map((s) => (
                  <li key={s.action} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{s.action}</span>
                    <div className="flex gap-1">
                      {s.keys.map((k) => (
                        <kbd key={k} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-xs">
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-6 w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
