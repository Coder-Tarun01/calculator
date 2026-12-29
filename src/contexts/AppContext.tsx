import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import type { HistoryEntry, UsageStats, FeedbackEntry, SearchHistoryEntry } from '@/types'
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '@/utils/storage'
import { generateId } from '@/utils/format'

interface FavoritesContextValue {
  favorites: string[]
  toggleFavorite: (calculatorId: string) => void
  isFavorite: (calculatorId: string) => boolean
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() =>
    getStorageItem<string[]>(STORAGE_KEYS.favorites, []),
  )

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.favorites, favorites)
  }, [favorites])

  const toggleFavorite = useCallback((calculatorId: string) => {
    setFavorites((prev) =>
      prev.includes(calculatorId)
        ? prev.filter((id) => id !== calculatorId)
        : [...prev, calculatorId],
    )
  }, [])

  const isFavorite = useCallback(
    (calculatorId: string) => favorites.includes(calculatorId),
    [favorites],
  )

  const clearFavorites = useCallback(() => setFavorites([]), [])

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}

interface HistoryContextValue {
  history: HistoryEntry[]
  addHistory: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void
  clearHistory: () => void
}

const HistoryContext = createContext<HistoryContextValue | null>(null)
const MAX_HISTORY = 50

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    getStorageItem<HistoryEntry[]>(STORAGE_KEYS.history, []),
  )

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.history, history)
  }, [history])

  const addHistory = useCallback((entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    setHistory((prev) => {
      const newEntry: HistoryEntry = { ...entry, id: generateId(), timestamp: Date.now() }
      return [newEntry, ...prev].slice(0, MAX_HISTORY)
    })
  }, [])

  const clearHistory = useCallback(() => setHistory([]), [])

  return (
    <HistoryContext.Provider value={{ history, addHistory, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  )
}

export function useHistory() {
  const ctx = useContext(HistoryContext)
  if (!ctx) throw new Error('useHistory must be used within HistoryProvider')
  return ctx
}

interface RecentContextValue {
  recent: string[]
  addRecent: (calculatorId: string) => void
}

const RecentContext = createContext<RecentContextValue | null>(null)
const MAX_RECENT = 12

export function RecentProvider({ children }: { children: React.ReactNode }) {
  const [recent, setRecent] = useState<string[]>(() =>
    getStorageItem<string[]>(STORAGE_KEYS.recent, []),
  )

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.recent, recent)
  }, [recent])

  const addRecent = useCallback((calculatorId: string) => {
    setRecent((prev) => [calculatorId, ...prev.filter((id) => id !== calculatorId)].slice(0, MAX_RECENT))
  }, [])

  return (
    <RecentContext.Provider value={{ recent, addRecent }}>
      {children}
    </RecentContext.Provider>
  )
}

export function useRecent() {
  const ctx = useContext(RecentContext)
  if (!ctx) throw new Error('useRecent must be used within RecentProvider')
  return ctx
}

interface UsageContextValue {
  usage: UsageStats[]
  trackUsage: (calculatorId: string) => void
  getMostUsed: (limit?: number) => UsageStats[]
  clearUsage: () => void
}

const UsageContext = createContext<UsageContextValue | null>(null)

export function UsageProvider({ children }: { children: React.ReactNode }) {
  const [usage, setUsage] = useState<UsageStats[]>(() =>
    getStorageItem<UsageStats[]>(STORAGE_KEYS.usage, []),
  )

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.usage, usage)
  }, [usage])

  const trackUsage = useCallback((calculatorId: string) => {
    setUsage((prev) => {
      const existing = prev.find((u) => u.calculatorId === calculatorId)
      if (existing) {
        return prev.map((u) =>
          u.calculatorId === calculatorId
            ? { ...u, count: u.count + 1, lastUsed: Date.now() }
            : u,
        )
      }
      return [...prev, { calculatorId, count: 1, lastUsed: Date.now() }]
    })
  }, [])

  const getMostUsed = useCallback(
    (limit = 8) => [...usage].sort((a, b) => b.count - a.count).slice(0, limit),
    [usage],
  )

  const clearUsage = useCallback(() => setUsage([]), [])

  return (
    <UsageContext.Provider value={{ usage, trackUsage, getMostUsed, clearUsage }}>
      {children}
    </UsageContext.Provider>
  )
}

export function useUsage() {
  const ctx = useContext(UsageContext)
  if (!ctx) throw new Error('useUsage must be used within UsageProvider')
  return ctx
}

interface SearchHistoryContextValue {
  searchHistory: SearchHistoryEntry[]
  addSearch: (query: string) => void
  clearSearchHistory: () => void
}

const SearchHistoryContext = createContext<SearchHistoryContextValue | null>(null)
const MAX_SEARCH = 10

export function SearchHistoryProvider({ children }: { children: React.ReactNode }) {
  const [searchHistory, setSearchHistory] = useState<SearchHistoryEntry[]>(() =>
    getStorageItem<SearchHistoryEntry[]>(STORAGE_KEYS.searchHistory, []),
  )

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.searchHistory, searchHistory)
  }, [searchHistory])

  const addSearch = useCallback((query: string) => {
    const trimmed = query.trim()
    if (!trimmed) return
    setSearchHistory((prev) =>
      [{ query: trimmed, timestamp: Date.now() }, ...prev.filter((s) => s.query !== trimmed)].slice(
        0,
        MAX_SEARCH,
      ),
    )
  }, [])

  const clearSearchHistory = useCallback(() => setSearchHistory([]), [])

  return (
    <SearchHistoryContext.Provider value={{ searchHistory, addSearch, clearSearchHistory }}>
      {children}
    </SearchHistoryContext.Provider>
  )
}

export function useSearchHistory() {
  const ctx = useContext(SearchHistoryContext)
  if (!ctx) throw new Error('useSearchHistory must be used within SearchHistoryProvider')
  return ctx
}

interface FeedbackContextValue {
  feedback: FeedbackEntry[]
  submitFeedback: (calculatorId: string, helpful: boolean, comment?: string) => void
  getFeedbackFor: (calculatorId: string) => FeedbackEntry[]
  deleteFeedback: (calculatorId: string, timestamp: number) => void
  clearFeedback: () => void
}

const FeedbackContext = createContext<FeedbackContextValue | null>(null)

export function FeedbackProvider({ children }: { children: React.ReactNode }) {
  const [feedback, setFeedback] = useState<FeedbackEntry[]>(() =>
    getStorageItem<FeedbackEntry[]>(STORAGE_KEYS.feedback, []),
  )

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.feedback, feedback)
  }, [feedback])

  const submitFeedback = useCallback((calculatorId: string, helpful: boolean, comment?: string) => {
    setFeedback((prev) => [
      { calculatorId, helpful, comment, timestamp: Date.now() },
      ...prev.filter((f) => f.calculatorId !== calculatorId || f.helpful !== helpful),
    ])
  }, [])

  const getFeedbackFor = useCallback(
    (calculatorId: string) => feedback.filter((f) => f.calculatorId === calculatorId),
    [feedback],
  )

  const deleteFeedback = useCallback((calculatorId: string, timestamp: number) => {
    setFeedback((prev) => prev.filter((f) => !(f.calculatorId === calculatorId && f.timestamp === timestamp)))
  }, [])

  const clearFeedback = useCallback(() => setFeedback([]), [])

  return (
    <FeedbackContext.Provider value={{ feedback, submitFeedback, getFeedbackFor, deleteFeedback, clearFeedback }}>
      {children}
    </FeedbackContext.Provider>
  )
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext)
  if (!ctx) throw new Error('useFeedback must be used within FeedbackProvider')
  return ctx
}

interface ToastContextValue {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = generateId()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-xl shadow-lg text-sm font-medium ${
              toast.type === 'success'
                ? 'bg-emerald-600 text-white'
                : toast.type === 'error'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800 text-white'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
