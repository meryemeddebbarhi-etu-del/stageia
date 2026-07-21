import { forwardRef } from 'react'
import { CalendarDays } from 'lucide-react'
import { cn } from '../../utils/classNames'

const DatePicker = forwardRef(function DatePicker(
  { label, error, className, id, ...props }, ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <CalendarDays className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="date"
          id={inputId}
          ref={ref}
          className={cn(
            'w-full rounded-xl border bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-ink dark:text-slate-100 transition-colors',
            'focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900/50 outline-none',
            error ? 'border-rose-300' : 'border-slate-200 dark:border-slate-700',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
    </div>
  )
})

export default DatePicker
