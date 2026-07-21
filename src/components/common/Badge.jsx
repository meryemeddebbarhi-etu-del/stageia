import { cn } from '../../utils/classNames'
import { STATUS_STYLES } from '../../utils/constants'

export default function Badge({ children, className }) {
  const style = STATUS_STYLES[children] || 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
  return (
    <span className={cn('inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap', style, className)}>
      {children}
    </span>
  )
}
