import type { jsPDF as JsPDFType } from 'jspdf'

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

function formatDateDisplay(isoDate: string): string {
  const [year, month, day] = isoDate.split('-')
  if (!year || !month || !day) return isoDate
  return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`
}

function getInputDisplayValue(input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string {
  if (input instanceof HTMLSelectElement) {
    return input.selectedOptions[0]?.text ?? input.value
  }

  const { type, value } = input
  if (!value) return ''

  if (type === 'date') return formatDateDisplay(value)
  if (type === 'time') return value
  if (type === 'datetime-local') {
    const [datePart, timePart] = value.split('T')
    return `${formatDateDisplay(datePart)} ${timePart ?? ''}`.trim()
  }

  return value
}

/** html2canvas cannot paint native date/time inputs — replace them with text in the clone. */
function fixInputsForPdfCapture(originalRoot: HTMLElement, clonedDoc: Document) {
  const clonedRoot = clonedDoc.querySelector('[data-pdf-export]')
  if (!clonedRoot) return

  const originalInputs = originalRoot.querySelectorAll('input, textarea, select')
  const clonedInputs = clonedRoot.querySelectorAll('input, textarea, select')

  originalInputs.forEach((orig, index) => {
    const original = orig as HTMLInputElement
    const clone = clonedInputs[index] as HTMLElement | undefined
    if (!clone) return

    const displayValue = getInputDisplayValue(original as HTMLInputElement)
    const needsReplacement = ['date', 'time', 'datetime-local', 'color'].includes(original.type)

    if (needsReplacement) {
      const replacement = clonedDoc.createElement('div')
      replacement.textContent = displayValue || '—'
      replacement.setAttribute('data-pdf-input', 'true')
      replacement.style.cssText = [
        'width: 100%',
        'padding: 10px 14px',
        'border-radius: 12px',
        'border: 1px solid #e2e8f0',
        'background: #ffffff',
        'color: #0f172a',
        'font-size: 14px',
        'font-family: Inter, system-ui, sans-serif',
        'box-sizing: border-box',
        'line-height: 1.4',
      ].join(';')
      clone.parentNode?.replaceChild(replacement, clone)
      return
    }

    if (orig instanceof HTMLInputElement || orig instanceof HTMLTextAreaElement) {
      const inputClone = clone as HTMLInputElement | HTMLTextAreaElement
      inputClone.value = displayValue
      inputClone.setAttribute('value', displayValue)
    }
  })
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
    pdf.save(`${slug}-results.pdf`)
  } catch {
    await exportTextPdf({ title, resultText, slug })
  }
}
