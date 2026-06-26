import { Copy, Share2, Printer, RotateCcw, Download, Star } from 'lucide-react'
import { useToast } from '@/contexts/AppContext'
import { useFavorites } from '@/contexts/AppContext'
import { copyToClipboard, getShareUrl } from '@/utils/format'
import { exportElementPdf } from '@/utils/pdf'

interface CalculatorActionsProps {
  calculatorId: string
  calculatorName: string
  calculatorSlug: string
  onReset: () => void
  resultText: string
  shareParams?: Record<string, string>
  printRef?: React.RefObject<HTMLElement | null>
}

export function CalculatorActions({
  calculatorId,
  calculatorName,
  calculatorSlug,
  onReset,
  resultText,
  shareParams,
  printRef,
}: CalculatorActionsProps) {
  const { showToast } = useToast()
  const { isFavorite, toggleFavorite } = useFavorites()

  const handleCopy = async () => {
    await copyToClipboard(resultText)
    showToast('Results copied to clipboard')
  }

  const handleShare = async () => {
    const url = getShareUrl(calculatorSlug, shareParams)
    if (navigator.share) {
      await navigator.share({ title: document.title, url })
    } else {
      await copyToClipboard(url)
      showToast('Share link copied')
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = async () => {
    try {
      await exportElementPdf({
        title: calculatorName,
        resultText,
        slug: calculatorSlug,
        element: printRef?.current ?? null,
      })
      showToast('PDF downloaded')
    } catch {
      showToast('Failed to generate PDF', 'error')
    }
  }

  const actions = [
    { icon: Copy, label: 'Copy', onClick: handleCopy },
    { icon: Share2, label: 'Share', onClick: handleShare },
    { icon: Printer, label: 'Print', onClick: handlePrint },
    { icon: Download, label: 'PDF', onClick: handleDownload },
    {
      icon: Star,
      label: isFavorite(calculatorId) ? 'Saved' : 'Save',
      onClick: () => {
        toggleFavorite(calculatorId)
        showToast(isFavorite(calculatorId) ? 'Removed from favorites' : 'Added to favorites')
      },
      active: isFavorite(calculatorId),
    },
    { icon: RotateCcw, label: 'Reset', onClick: onReset },
  ]

  return (
    <div className="flex flex-wrap gap-2 no-print">
      {actions.map(({ icon: Icon, label, onClick, active }) => (
        <button
          key={label}
          type="button"
          onClick={onClick}
          className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-xl border transition-colors ${
            active
              ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
              : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
          }`}
        >
          <Icon className="w-4 h-4" />
          {label}
        </button>
      ))}
    </div>
  )
}
