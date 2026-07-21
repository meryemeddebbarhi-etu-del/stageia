import { forwardRef } from 'react'
import { cn } from '../../utils/classNames'

const Textarea = forwardRef(function Textarea(
  { label, error, className, id, rows = 4, ...props }, ref
) {
  const areaId = id || label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={areaId} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        id={areaId}
        ref={ref}
        rows={rows}
        className={cn(
          'w-full rounded-xl border bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-ink dark:text-slate-100 placeholder:text-slate-400 transition-colors resize-none',
          'focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900/50 outline-none',
          error ? 'border-rose-300' : 'border-slate-200 dark:border-slate-700',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
    </div>
  )
})

export default Textarea
