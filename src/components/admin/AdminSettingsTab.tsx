import { useState } from 'react'
import { KeyRound, Megaphone, Download, Upload, RotateCcw } from 'lucide-react'
import { useAdmin } from '@/contexts/AdminContext'
import { useToast } from '@/contexts/AppContext'

export function AdminSettingsTab() {
  const {
    config,
    setAnnouncement,
    changePassword,
    hasCustomPassword,
    resetPasswordToDefault,
    exportConfig,
    importConfig,
    resetAllConfig,
  } = useAdmin()
  const { showToast } = useToast()

  const [banner, setBanner] = useState(config.announcement)
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [pwError, setPwError] = useState('')
  const [importText, setImportText] = useState('')

  const saveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault()
    setAnnouncement({
      enabled: banner.enabled,
      message: banner.message.trim(),
      linkText: banner.linkText.trim(),
      linkUrl: banner.linkUrl.trim(),
    })
    showToast('Announcement settings saved')
  }

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    setPwError('')
    if (newPw !== confirmPw) {
      setPwError('New password and confirmation do not match.')
      return
    }
    const res = changePassword(currentPw, newPw)
    if (!res.ok) {
      setPwError(res.error ?? 'Could not update password.')
      return
    }
    setCurrentPw('')
    setNewPw('')
    setConfirmPw('')
    showToast('Admin password updated')
  }

  const handleDownloadConfig = () => {
    const blob = new Blob([exportConfig()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `calcstudio-admin-config-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Admin configuration exported')
  }

  const handleImportConfig = () => {
    const res = importConfig(importText)
    if (!res.ok) {
      showToast(res.error ?? 'Import failed', 'error')
      return
    }
    setImportText('')
    showToast('Admin configuration imported')
  }

  return (
    <div className="space-y-6">
      <form onSubmit={saveAnnouncement} className="card p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Megaphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <div>
              <h2 className="text-lg font-semibold">Site Announcement Banner</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Optional top banner displayed across the site when enabled.
              </p>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={banner.enabled}
              onChange={(e) => setBanner({ ...banner, enabled: e.target.checked })}
              className="w-4 h-4 rounded accent-blue-600"
            />
            Enabled
          </label>
        </div>

        <input
          type="text"
          value={banner.message}
          onChange={(e) => setBanner({ ...banner, message: e.target.value })}
          placeholder="Announcement message (e.g., New ₹ Vaddi Interest Calculators now live!)"
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
        />

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={banner.linkText}
            onChange={(e) => setBanner({ ...banner, linkText: e.target.value })}
            placeholder="Optional CTA text (e.g., Explore now)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="text"
            value={banner.linkUrl}
            onChange={(e) => setBanner({ ...banner, linkUrl: e.target.value })}
            placeholder="Optional CTA URL (e.g., /rupee-interest or https://...)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          Save Banner Settings
        </button>
      </form>

      <form onSubmit={handlePasswordChange} className="card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <div>
              <h2 className="text-lg font-semibold">Admin Password</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Change your browser-stored admin password (SHA-256 hashed in localStorage).
              </p>
            </div>
          </div>
          {hasCustomPassword && (
            <button
              type="button"
              onClick={() => {
                resetPasswordToDefault()
                showToast('Reset admin password to default')
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Default
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="password"
            value={currentPw}
            onChange={(e) => setCurrentPw(e.target.value)}
            placeholder="Current password"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="password"
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            placeholder="New password (min 6 chars)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="password"
            value={confirmPw}
            onChange={(e) => setConfirmPw(e.target.value)}
            placeholder="Confirm new password"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>

        {pwError && (
          <p className="text-xs text-red-600 dark:text-red-400">{pwError}</p>
        )}

        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          Update Password
        </button>
      </form>

      <div className="card p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Backup &amp; Restore Configuration</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Export or import your calculator visibility, backlinks, and banner settings as JSON.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadConfig}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="w-4 h-4" />
            Export Config JSON
          </button>
          <button
            type="button"
            onClick={() => {
              resetAllConfig()
              setBanner({ enabled: false, message: '', linkText: '', linkUrl: '' })
              showToast('Reset all admin configuration to defaults')
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <RotateCcw className="w-4 h-4" />
            Reset All Overrides
          </button>
        </div>

        <div className="space-y-2 pt-2">
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={4}
            placeholder="Paste exported JSON configuration here to restore..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"
          />
          <button
            type="button"
            onClick={handleImportConfig}
            disabled={!importText.trim()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium disabled:opacity-40"
          >
            <Upload className="w-4 h-4" />
            Import Config JSON
          </button>
        </div>
      </div>
    </div>
  )
}
