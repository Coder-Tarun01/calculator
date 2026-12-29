import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Lock, Eye, EyeOff, ShieldCheck, ArrowLeft } from 'lucide-react'
import { useAdmin } from '@/contexts/AdminContext'
import { useToast } from '@/contexts/AppContext'
import { SITE_NAME } from '@/constants'

const MAX_ATTEMPTS = 5
const COOLDOWN_SECONDS = 30

export function AdminLogin() {
  const { login } = useAdmin()
  const { showToast } = useToast()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [cooldownLeft, setCooldownLeft] = useState(0)

  useEffect(() => {
    if (cooldownLeft <= 0) return
    const timer = setInterval(() => {
      setCooldownLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldownLeft])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (cooldownLeft > 0) return

    if (!password.trim()) {
      setError('Please enter the admin password.')
      return
    }

    const ok = login(password)
    if (ok) {
      setError('')
      setAttempts(0)
      showToast('Welcome to the Admin Panel')
      return
    }

    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)
    if (nextAttempts >= MAX_ATTEMPTS) {
      setCooldownLeft(COOLDOWN_SECONDS)
      setAttempts(0)
      setError(`Too many failed attempts. Please wait ${COOLDOWN_SECONDS}s before trying again.`)
    } else {
      setError(`Incorrect admin password (${MAX_ATTEMPTS - nextAttempts} attempts remaining).`)
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md card p-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{SITE_NAME} Admin</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Enter your admin password to unlock the frontend management console.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium mb-1.5">
              Admin Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Enter admin password"
                autoFocus
                disabled={cooldownLeft > 0}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={cooldownLeft > 0}
            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors disabled:opacity-50"
          >
            {cooldownLeft > 0 ? `Locked (${cooldownLeft}s)` : 'Access Admin Panel'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Client-side auth (no backend)</span>
          <Link to="/" className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to site
          </Link>
        </div>
      </div>
    </div>
  )
}
