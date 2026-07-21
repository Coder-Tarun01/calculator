import type { jsPDF as JsPDFType } from 'jspdf'
import { SITE_NAME, SITE_URL } from '@/constants'

interface PdfExportOptions {
  title: string
  resultText: string
  slug: string
  element?: HTMLElement | null
}

async function loadJsPDF() {
  const { default: jsPDF } = await import('jspdf')
  return jsPDF
}

function addBrandingToAllPages(pdf: JsPDFType, title: string) {
  const pages =
    typeof (pdf as unknown as { getNumberOfPages?: () => number }).getNumberOfPages === 'function'
      ? (pdf as unknown as { getNumberOfPages: () => number }).getNumberOfPages()
      : Math.max(1, (pdf.internal.pages?.length ?? 2) - 1)
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const generatedAt = new Date().toLocaleString()

  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page)

    // Header branding
    pdf.setFontSize(10)
    pdf.setTextColor(37, 99, 235)
    pdf.text(SITE_NAME, 10, 8)
    pdf.setFontSize(8)
    pdf.setTextColor(100, 116, 139)
    pdf.text(SITE_URL, pageWidth - 10, 8, { align: 'right' })

    // Footer branding
    pdf.setFontSize(8)
    pdf.setTextColor(100, 116, 139)
    pdf.text(`${title} • ${generatedAt}`, 10, pageHeight - 6)
    pdf.text(`Page ${page} of ${pages}`, pageWidth - 10, pageHeight - 6, { align: 'right' })
  }
}

function formatDateDisplay(isoDate: string): string {
  const [year, month, day] = isoDate.split('-')
  if (!year || !month || !day) return isoDate
  return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`
}

function getInputDisplayValue(input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string {
  if (input instanceof HTMLSelectElement) {
    return input.selectedOptions[0]?.text ?? input.value
  }

  if (input instanceof HTMLInputElement && input.type === 'checkbox') {
    return input.checked ? 'Yes' : 'No'
  }

  if (input instanceof HTMLInputElement && input.type === 'radio') {
    return input.checked ? input.value : ''
  }

  const { type, value } = input
  if (!value && type !== 'number') return ''

  if (type === 'date') return formatDateDisplay(value)
  if (type === 'time') return value
  if (type === 'datetime-local') {
    const [datePart, timePart] = value.split('T')
    return `${formatDateDisplay(datePart)} ${timePart ?? ''}`.trim()
  }

  return value
}

function createTextReplacement(
  clonedDoc: Document,
  displayValue: string,
  original: HTMLElement,
): HTMLDivElement {
  const replacement = clonedDoc.createElement('div')
  replacement.textContent = displayValue || '—'
  replacement.setAttribute('data-pdf-input', 'true')

  const computed = window.getComputedStyle(original)
  const isCompact = parseFloat(computed.width) < 140

  replacement.style.cssText = [
    'box-sizing: border-box',
    'line-height: 1.4',
    'font-family: Inter, system-ui, sans-serif',
    'border: 1px solid #e2e8f0',
    'background: #ffffff',
    'color: #0f172a',
    '-webkit-text-fill-color: #0f172a',
    'print-color-adjust: exact',
    '-webkit-print-color-adjust: exact',
    isCompact ? 'width: 7rem' : 'width: 100%',
    isCompact ? 'padding: 6px 10px' : 'padding: 10px 14px',
    isCompact ? 'font-size: 13px' : 'font-size: 14px',
    isCompact ? 'text-align: right' : 'text-align: left',
    'border-radius: 12px',
  ].join(';')

  return replacement
}

function createRangeReplacement(clonedDoc: Document, original: HTMLInputElement): HTMLDivElement {
  const container = clonedDoc.createElement('div')
  container.setAttribute('data-pdf-range', 'true')

  const min = Number(original.min) || 0
  const max = Number(original.max) || 100
  const val = Number(original.value)
  const pct = max > min ? Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100)) : 0

  container.style.cssText = 'width: 100%; padding: 2px 0 4px;'

  const track = clonedDoc.createElement('div')
  track.style.cssText = 'height: 8px; background: #e2e8f0; border-radius: 9999px; overflow: hidden;'

  const fill = clonedDoc.createElement('div')
  fill.style.cssText = `height: 100%; width: ${pct}%; background: #2563eb; border-radius: 9999px;`

  track.appendChild(fill)
  container.appendChild(track)

  return container
}

function replaceCloneInput(
  clonedDoc: Document,
  original: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  clone: HTMLElement,
) {
  if (original instanceof HTMLInputElement) {
    if (original.type === 'hidden') return

    if (original.type === 'range') {
      const replacement = createRangeReplacement(clonedDoc, original)
      clone.parentNode?.replaceChild(replacement, clone)
      return
    }

    if (original.type === 'radio' && !original.checked) {
      clone.remove()
      return
    }
  }

  const displayValue = getInputDisplayValue(original as HTMLInputElement)
  const replacement = createTextReplacement(clonedDoc, displayValue, clone)
  clone.parentNode?.replaceChild(replacement, clone)
}

/** html2canvas cannot paint native form controls — replace them with text in the clone. */
function fixInputsForPdfCapture(originalRoot: HTMLElement, clonedDoc: Document) {
  const clonedRoot = clonedDoc.querySelector('[data-pdf-export]')
  if (!clonedRoot) return

  const originalInputs = Array.from(
    originalRoot.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
      'input, textarea, select',
    ),
  )
  const clonedInputs = Array.from(
    clonedRoot.querySelectorAll<HTMLElement>('input, textarea, select'),
  )

  // Replace from end to start so live DOM indices stay aligned
  for (let index = originalInputs.length - 1; index >= 0; index--) {
    const original = originalInputs[index]
    const clone = clonedInputs[index]
    if (!original || !clone) continue
    replaceCloneInput(clonedDoc, original, clone)
  }
}

function injectPdfCaptureStyles(clonedDoc: Document) {
  const style = clonedDoc.createElement('style')
  style.textContent = `
    [data-pdf-export] {
      background-color: #ffffff !important;
      color: #0f172a !important;
    }
    [data-pdf-export] .card {
      background-color: #ffffff !important;
      border-color: #e2e8f0 !important;
      color: #0f172a !important;
      background-image: none !important;
    }
    [data-pdf-export] h2,
    [data-pdf-export] h3,
    [data-pdf-export] label,
    [data-pdf-export] p,
    [data-pdf-export] span {
      color: #334155 !important;
    }
    [data-pdf-export] .text-3xl,
    [data-pdf-export] .text-4xl,
    [data-pdf-export] .font-bold,
    [data-pdf-export] .font-semibold {
      color: #0f172a !important;
    }
    [data-pdf-export] button {
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }
  `
  clonedDoc.head.appendChild(style)
}

export async function exportTextPdf({ title, resultText, slug }: PdfExportOptions) {
  const jsPDF = await loadJsPDF()
  const pdf = new jsPDF('p', 'mm', 'a4')
  const margin = 14
  const pageWidth = pdf.internal.pageSize.getWidth()
  const maxWidth = pageWidth - margin * 2

  pdf.setFontSize(18)
  pdf.text(title, margin, 20)

  pdf.setFontSize(10)
  pdf.setTextColor(100, 116, 139)
  pdf.text(`Generated on ${new Date().toLocaleString()}`, margin, 28)

  pdf.setFontSize(12)
  pdf.setTextColor(15, 23, 42)
  const lines = pdf.splitTextToSize(resultText, maxWidth) as string[]
  let y = 40
  const lineHeight = 7
  const pageHeight = pdf.internal.pageSize.getHeight()

  for (const line of lines) {
    if (y > pageHeight - margin) {
      pdf.addPage()
      y = margin
    }
    pdf.text(line, margin, y)
    y += lineHeight
  }

  addBrandingToAllPages(pdf, title)
  pdf.save(`${slug}-results.pdf`)
}

function addCanvasToPdf(pdf: JsPDFType, canvas: HTMLCanvasElement) {
  const margin = 10
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const contentWidth = pageWidth - margin * 2
  const imgHeight = (canvas.height * contentWidth) / canvas.width

  let heightLeft = imgHeight
  let position = margin

  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', margin, position, contentWidth, imgHeight)
  heightLeft -= pageHeight - margin

  while (heightLeft > 0) {
    pdf.addPage()
    position = margin - (imgHeight - heightLeft)
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', margin, position, contentWidth, imgHeight)
    heightLeft -= pageHeight - margin
  }
}

export async function exportElementPdf({ title, resultText, slug, element }: PdfExportOptions) {
  if (!element) {
    await exportTextPdf({ title, resultText, slug })
    return
  }

  try {
    const { default: html2canvas } = await import('html2canvas-pro')
    const jsPDF = await loadJsPDF()

    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
      onclone: (clonedDoc) => {
        injectPdfCaptureStyles(clonedDoc)
        const cloned = clonedDoc.querySelector('[data-pdf-export]') as HTMLElement | null
        if (cloned) {
          cloned.style.background = '#ffffff'
          cloned.style.color = '#0f172a'
        }
        fixInputsForPdfCapture(element, clonedDoc)
      },
    })

    const pdf = new jsPDF('p', 'mm', 'a4')
    pdf.setProperties({ title })
    addCanvasToPdf(pdf, canvas)
    addBrandingToAllPages(pdf, title)
    pdf.save(`${slug}-results.pdf`)
  } catch {
    await exportTextPdf({ title, resultText, slug })
  }
}
