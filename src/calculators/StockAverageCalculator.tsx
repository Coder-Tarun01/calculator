import { useMemo, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { CalculatorLayout } from '@/components/layouts/CalculatorLayout'
import { ResultCard } from '@/components/ResultCard'
import { CurrencyInput, NumberInput } from '@/components/SmartInput'
import { PieChartCard } from '@/components/Charts'
import { getCalculatorBySlug } from '@/data/calculators'
import { calculateStockAverage } from '@/utils/calculations'
import { formatIndianCurrency, formatNumber, parseShareParams } from '@/utils/format'
import { useTrackCalculator } from '@/hooks'

const config = getCalculatorBySlug('stock-average-calculator')!

const MAX_LOTS = 10
const LOT_COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#ec4899', '#84cc16', '#f97316', '#6366f1']

interface PurchaseLot {
  id: string
  qty: number
  price: number
}

function createLot(qty = 0, price = 0): PurchaseLot {
  return { id: crypto.randomUUID(), qty, price }
}

function parseLotsFromShareParams(): PurchaseLot[] | null {
  const params = parseShareParams()
  if (params.lots) {
    const parsed = params.lots
      .split(',')
      .map((pair) => {
        const [qty, price] = pair.split(':').map((v) => Number(v))
        return createLot(Number.isFinite(qty) ? qty : 0, Number.isFinite(price) ? price : 0)
      })
      .filter((lot) => lot.qty > 0 || lot.price > 0)
    return parsed.length > 0 ? parsed : null
  }

  const legacyLots = [1, 2, 3]
    .map((i) => ({
      qty: Number(params[`qty${i}`] ?? 0),
      price: Number(params[`price${i}`] ?? 0),
    }))
    .filter((lot) => lot.qty > 0 && lot.price > 0)
    .map((lot) => createLot(lot.qty, lot.price))

  return legacyLots.length > 0 ? legacyLots : null
}

const defaultLots = (): PurchaseLot[] => [createLot(100, 250), createLot(50, 200)]

export default function StockAverageCalculator() {
  const [lots, setLots] = useState<PurchaseLot[]>(() => parseLotsFromShareParams() ?? defaultLots())

  const result = useMemo(
    () => calculateStockAverage(lots.map((lot) => ({ qty: lot.qty, price: lot.price }))),
    [lots],
  )

  const validLots = lots.filter((lot) => lot.qty > 0 && lot.price > 0)

  const resultText =
    validLots.length > 0
      ? `Average price: ${formatIndianCurrency(result.averagePrice)} for ${formatNumber(result.totalQty, 0)} shares`
      : 'Enter at least one purchase with quantity and price'

  const shareParams = {
    lots: validLots.map((lot) => `${lot.qty}:${lot.price}`).join(','),
  }

  useTrackCalculator(
    config.id,
    config.name,
    config.slug,
    Object.fromEntries(lots.flatMap((lot, i) => [[`qty${i + 1}`, String(lot.qty)], [`price${i + 1}`, String(lot.price)]])),
    {
      average: formatIndianCurrency(result.averagePrice),
      shares: formatNumber(result.totalQty, 0),
      investment: formatIndianCurrency(result.totalCost),
    },
    validLots.length > 0,
  )

  const updateLot = (id: string, patch: Partial<Pick<PurchaseLot, 'qty' | 'price'>>) => {
    setLots((prev) => prev.map((lot) => (lot.id === id ? { ...lot, ...patch } : lot)))
  }

  const addLot = () => {
    if (lots.length >= MAX_LOTS) return
    setLots((prev) => [...prev, createLot()])
  }

  const removeLot = (id: string) => {
    if (lots.length <= 1) return
    setLots((prev) => prev.filter((lot) => lot.id !== id))
  }

  const reset = () => setLots(defaultLots())

  const chartData = validLots.map((lot, i) => ({
    name: `Purchase ${i + 1}`,
    value: Math.round(lot.qty * lot.price),
    color: LOT_COLORS[i % LOT_COLORS.length],
  }))

  return (
    <CalculatorLayout
      meta={config}
      content={config.content}
      faqs={config.faqs}
      formula={config.formula}
      example={config.example}
      onReset={reset}
      resultText={resultText}
      shareParams={shareParams}
      results={
        <ResultCard
          results={[
            {
              label: 'Average Buy Price',
              value: validLots.length > 0 ? formatIndianCurrency(result.averagePrice) : '—',
              highlight: true,
            },
            { label: 'Total Shares', value: validLots.length > 0 ? formatNumber(result.totalQty, 0) : '—' },
            { label: 'Total Investment', value: validLots.length > 0 ? formatIndianCurrency(result.totalCost) : '—' },
            { label: 'Purchases', value: validLots.length > 0 ? String(result.lotCount) : '—' },
          ]}
        />
      }
      charts={chartData.length > 1 ? <PieChartCard title="Investment by Purchase" data={chartData} /> : undefined}
    >
      <div className="space-y-5">
        {lots.map((lot, index) => (
          <div key={lot.id} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Purchase {index + 1}</p>
              {lots.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLot(lot.id)}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  aria-label={`Remove purchase ${index + 1}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NumberInput
                label="Shares"
                value={lot.qty}
                onChange={(qty) => updateLot(lot.id, { qty })}
                min={0}
                max={1000000}
                suffix="shares"
              />
              <CurrencyInput
                label="Price per Share"
                value={lot.price}
                onChange={(price) => updateLot(lot.id, { price })}
                min={0}
              />
            </div>
          </div>
        ))}

        {lots.length < MAX_LOTS && (
          <button
            type="button"
            onClick={addLot}
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add another purchase
          </button>
        )}
      </div>
    </CalculatorLayout>
  )
}
