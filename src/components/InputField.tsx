import { cn } from '@/utils/format'

interface InputFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'number' | 'date'
  prefix?: string
  suffix?: string
  placeholder?: string
  hint?: string
  id?: string
  min?: number
  max?: number
  step?: number
}

export function InputField({
  label,
  value,
  onChange,
  type = 'text',
  prefix,
  suffix,
  placeholder,
  hint,
  id,
  min,
  max,
  step,
}: InputFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3.5 text-sm text-slate-400 pointer-events-none">{prefix}</span>
        )}
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          className={cn(
            'w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500',
            prefix ? 'pl-8' : 'pl-3.5',
            suffix ? 'pr-10' : 'pr-3.5',
          )}
          aria-describedby={hint ? `${inputId}-hint` : undefined}
        />
        {suffix && (
          <span className="absolute right-3.5 text-sm text-slate-400 pointer-events-none">{suffix}</span>
        )}
      </div>
      {hint && (
        <p id={`${inputId}-hint`} className="text-xs text-slate-500">
          {hint}
        </p>
      )}
    </div>
  )
}
