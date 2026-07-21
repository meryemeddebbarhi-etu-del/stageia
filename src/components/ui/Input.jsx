import { forwardRef } from 'react'
import { cn } from '../../utils/classNames'

const Input = forwardRef(function Input(
  { label, error, icon: Icon, hint, className, id, ...props }, ref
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
        {Icon && <Icon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            'w-full rounded-xl border bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-ink dark:text-slate-100 placeholder:text-slate-400 transition-colors',
            'focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900/50 outline-none',
            Icon && 'pl-10',
            error ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-100' : 'border-slate-200 dark:border-slate-700',
            className
          )}
          {...props}
        />
      </div>
      {hint && !error && <p className="mt-1.5 text-xs text-slate-400">{hint}</p>}
      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
    </div>
  )
})

export default Input
