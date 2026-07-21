import { motion } from 'framer-motion'
import { cn } from '../../utils/classNames'

export default function ProgressBar({ value = 0, size = 'md', color = 'primary', showLabel = false }) {
  const heights = { sm: 'h-1.5', md: 'h-2', lg: 'h-3' }
  const colors = {
    primary: 'bg-primary-600',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
  }
  const barColor = value >= 80 ? colors.success : value >= 40 ? colors[color] : colors.warning

  return (
    <div className="w-full">
      <div className={cn('w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden', heights[size])}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={cn('h-full rounded-full', barColor)}
        />
      </div>
      {showLabel && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{value}%</p>}
    </div>
  )
}
