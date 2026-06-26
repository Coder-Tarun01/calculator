import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { FAQItem, FormulaSection, WorkedExample } from '@/types'

export function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="card p-6" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-lg font-semibold mb-4">
        Frequently Asked Questions
      </h2>
      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              aria-expanded={openIndex === i}
            >
              {faq.question}
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
              />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}

export function FormulaSection({ formula }: { formula: FormulaSection }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="card p-6" aria-labelledby="formula-heading">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left"
        aria-expanded={open}
      >
        <h2 id="formula-heading" className="text-lg font-semibold">
          {formula.title}
        </h2>
        <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {formula.description}
            </p>
            <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-sm text-center overflow-x-auto">
              {formula.formula}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export function ExampleSection({ example }: { example: WorkedExample }) {
  return (
    <section className="card p-6" aria-labelledby="example-heading">
      <h2 id="example-heading" className="text-lg font-semibold mb-4">
        {example.title}
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-3">
          {example.inputs.map((input) => (
            <div key={input.label} className="flex justify-between text-sm">
              <span className="text-slate-500">{input.label}</span>
              <span className="font-medium">{input.value}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30">
          <div className="text-center">
            <p className="text-sm text-slate-500 mb-1">{example.result.label}</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{example.result.value}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
