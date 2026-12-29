import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Calculator,
  Globe,
  MessageSquare,
  Settings,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  BookOpen,
  Layers,
} from 'lucide-react'
import { SEOHead } from '@/components/SEOHead'
import { AdminLogin } from '@/components/admin/AdminLogin'
import { AdminBacklinksTab } from '@/components/admin/AdminBacklinksTab'
import { AdminCalculatorsTab } from '@/components/admin/AdminCalculatorsTab'
import { AdminFeedbackTab } from '@/components/admin/AdminFeedbackTab'
import { AdminSettingsTab } from '@/components/admin/AdminSettingsTab'
import { PieChartCard } from '@/components/Charts'
import { useAdmin } from '@/contexts/AdminContext'
import { useFeedback, useUsage, useHistory, useToast } from '@/contexts/AppContext'
import { calculators, getCalculatorsByCategory, getCalculatorById } from '@/data/calculators'
import { categories } from '@/data/categories'
import { guides } from '@/data/guides/registry'
import { CATEGORY_LABELS, SITE_NAME } from '@/constants'

type AdminTab = 'overview' | 'calculators' | 'backlinks' | 'feedback' | 'settings'

const TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'calculators', label: 'Calculators', icon: Calculator },
  { id: 'backlinks', label: 'Backlinks', icon: Globe },
  { id: 'feedback', label: 'Feedback & Data', icon: MessageSquare },
  { id: 'settings', label: 'Settings & Security', icon: Settings },
]

export function AdminPage() {
  const { isAuthenticated, logout, config, networkWebsites } = useAdmin()
  const { feedback } = useFeedback()
  const { usage, getMostUsed } = useUsage()
  const { history } = useHistory()
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')

  const totalRuns = useMemo(() => usage.reduce((sum, u) => sum + u.count, 0), [usage])
  const helpfulCount = useMemo(() => feedback.filter((f) => f.helpful).length, [feedback])
  const helpfulRate = feedback.length > 0 ? Math.round((helpfulCount / feedback.length) * 100) : 100
  const activeCalculatorCount = calculators.length - config.disabledCalculatorIds.length

  const categoryChartData = useMemo(
    () =>
      categories.map((cat) => ({
        name: CATEGORY_LABELS[cat.id],
        value: getCalculatorsByCategory(cat.id).length,
      })),
    [],
  )

  const topUsed = useMemo(
    () =>
      getMostUsed(6)
        .map((item) => ({
          ...item,
          calc: getCalculatorById(item.calculatorId),
        }))
        .filter((item) => item.calc),
    [getMostUsed],
  )

  return (
    <>
      <SEOHead
        title="Admin Panel"
        description={`${SITE_NAME} frontend admin panel`}
        path="/admin"
        robots="noindex, nofollow"
      />

      {!isAuthenticated ? (
        <AdminLogin />
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                <ShieldCheck className="w-4 h-4" />
                Frontend Admin Console
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{SITE_NAME} Admin Panel</h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                View Site
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout()
                  showToast('Admin session locked')
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <LogOut className="w-4 h-4" />
                Lock Panel
              </button>
            </div>
          </header>

          <nav className="flex flex-wrap gap-2" aria-label="Admin sections">
            {TABS.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </nav>

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="card p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Active Calculators</span>
                    <Calculator className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold mt-2">
                    {activeCalculatorCount}
                    <span className="text-sm font-normal text-slate-400 ml-1">/ {calculators.length}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {categories.length} categories • {guides.length} guides
                  </div>
                </div>

                <div className="card p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Local Calculation Runs</span>
                    <Layers className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-bold mt-2">{totalRuns}</div>
                  <div className="text-xs text-slate-500 mt-1">{history.length} saved history entries</div>
                </div>

                <div className="card p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Feedback Score</span>
                    <MessageSquare className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-3xl font-bold mt-2">{helpfulRate}%</div>
                  <div className="text-xs text-slate-500 mt-1">{feedback.length} total ratings</div>
                </div>

                <div className="card p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Network Backlinks</span>
                    <Globe className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold mt-2">{networkWebsites.length}</div>
                  <div className="text-xs text-slate-500 mt-1">Active across footer &amp; pages</div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <PieChartCard title="Calculators by Category" data={categoryChartData} />

                <div className="card p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                      Most Used Calculators (This Browser)
                    </h3>
                    {topUsed.length === 0 ? (
                      <p className="text-sm text-slate-500 py-8 text-center">
                        No usage recorded in this browser yet.
                      </p>
                    ) : (
                      <ul className="space-y-2.5">
                        {topUsed.map((item) => (
                          <li
                            key={item.calculatorId}
                            className="flex items-center justify-between text-sm py-2 border-b border-slate-100 dark:border-slate-800 last:border-0"
                          >
                            <span className="font-medium">{item.calc?.name}</span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-medium">
                              {item.count} runs
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('calculators')}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      Manage Calculators
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('backlinks')}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      Edit Backlinks
                    </button>
                    <Link
                      to="/guides"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      View Guides ({guides.length})
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calculators' && <AdminCalculatorsTab />}
          {activeTab === 'backlinks' && <AdminBacklinksTab />}
          {activeTab === 'feedback' && <AdminFeedbackTab />}
          {activeTab === 'settings' && <AdminSettingsTab />}
        </div>
      )}
    </>
  )
}
