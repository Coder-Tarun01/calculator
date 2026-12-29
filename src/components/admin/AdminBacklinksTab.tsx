import { useState } from 'react'
import { Plus, Trash2, Edit3, Check, X, RotateCcw, ExternalLink, ArrowUp, ArrowDown } from 'lucide-react'
import { useAdmin } from '@/contexts/AdminContext'
import { useToast } from '@/contexts/AppContext'
import type { NetworkWebsite } from '@/constants'

const EMPTY_SITE: NetworkWebsite = {
  name: '',
  url: '',
  title: '',
  description: '',
}

export function AdminBacklinksTab() {
  const { networkWebsites, setNetworkWebsites, resetNetworkWebsites, config } = useAdmin()
  const { showToast } = useToast()

  const [newSite, setNewSite] = useState<NetworkWebsite>(EMPTY_SITE)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editDraft, setEditDraft] = useState<NetworkWebsite>(EMPTY_SITE)

  const validateUrl = (url: string) => {
    try {
      const parsed = new URL(url.trim())
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
    } catch {
      return false
    }
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newSite.name.trim() || !newSite.url.trim()) {
      showToast('Name and URL are required.', 'error')
      return
    }
    if (!validateUrl(newSite.url)) {
      showToast('Enter a valid URL starting with https:// or http://', 'error')
      return
    }
    const entry: NetworkWebsite = {
      name: newSite.name.trim(),
      url: newSite.url.trim(),
      title: newSite.title.trim() || newSite.name.trim(),
      description: newSite.description.trim() || newSite.name.trim(),
    }
    setNetworkWebsites([...networkWebsites, entry])
    setNewSite(EMPTY_SITE)
    showToast('Backlink website added')
  }

  const startEdit = (index: number) => {
    setEditingIndex(index)
    setEditDraft(networkWebsites[index])
  }

  const saveEdit = (index: number) => {
    if (!editDraft.name.trim() || !validateUrl(editDraft.url)) {
      showToast('Please provide a valid name and URL.', 'error')
      return
    }
    const updated = networkWebsites.map((item, i) =>
      i === index
        ? {
            name: editDraft.name.trim(),
            url: editDraft.url.trim(),
            title: editDraft.title.trim() || editDraft.name.trim(),
            description: editDraft.description.trim() || editDraft.name.trim(),
          }
        : item,
    )
    setNetworkWebsites(updated)
    setEditingIndex(null)
    showToast('Backlink updated')
  }

  const handleDelete = (index: number) => {
    setNetworkWebsites(networkWebsites.filter((_, i) => i !== index))
    showToast('Backlink removed')
  }

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= networkWebsites.length) return
    const next = [...networkWebsites]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    setNetworkWebsites(next)
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-semibold">Network Backlinks ({networkWebsites.length})</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage external backlinks shown in Footer, Home, About, Contact, Sitemap, and Organization schema.
            </p>
          </div>
          {config.networkWebsites !== null && (
            <button
              type="button"
              onClick={() => {
                resetNetworkWebsites()
                showToast('Restored default backlinks')
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Defaults
            </button>
          )}
        </div>

        <div className="space-y-3">
          {networkWebsites.map((site, idx) => (
            <div
              key={`${site.url}-${idx}`}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50"
            >
              {editingIndex === idx ? (
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={editDraft.name}
                    onChange={(e) => setEditDraft({ ...editDraft, name: e.target.value })}
                    placeholder="Site Name"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                  />
                  <input
                    type="url"
                    value={editDraft.url}
                    onChange={(e) => setEditDraft({ ...editDraft, url: e.target.value })}
                    placeholder="https://example.com/"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                  />
                  <input
                    type="text"
                    value={editDraft.title}
                    onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                    placeholder="Link title attribute"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                  />
                  <input
                    type="text"
                    value={editDraft.description}
                    onChange={(e) => setEditDraft({ ...editDraft, description: e.target.value })}
                    placeholder="Short description"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                  />
                  <div className="sm:col-span-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingIndex(null)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium"
                    >
                      <X className="w-3.5 h-3.5" />
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => saveEdit(idx)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{site.name}</span>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener"
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 truncate"
                      >
                        {site.url}
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{site.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      title="Move up"
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === networkWebsites.length - 1}
                      title="Move down"
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(idx)}
                      title="Edit"
                      className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(idx)}
                      title="Delete"
                      className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleAdd} className="card p-6">
        <h3 className="text-base font-semibold mb-4">Add New Backlink</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={newSite.name}
            onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
            placeholder="Anchor / Website Name *"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="url"
            value={newSite.url}
            onChange={(e) => setNewSite({ ...newSite, url: e.target.value })}
            placeholder="https://example.taruninti.in/ *"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="text"
            value={newSite.title}
            onChange={(e) => setNewSite({ ...newSite, title: e.target.value })}
            placeholder="SEO Title attribute (optional)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="text"
            value={newSite.description}
            onChange={(e) => setNewSite({ ...newSite, description: e.target.value })}
            placeholder="Short description (optional)"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>
        <button
          type="submit"
          className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Website
        </button>
      </form>
    </div>
  )
}
