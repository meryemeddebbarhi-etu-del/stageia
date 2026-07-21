import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/classNames'

const accents = {
  primary: 'from-primary-600 to-primary-800 text-primary-600 bg-primary-50 dark:bg-primary-900/30',
  teal: 'from-accent-teal to-cyan-700 text-accent-teal bg-cyan-50 dark:bg-cyan-900/20',
  amber: 'from-accent-amber to-amber-700 text-accent-amber bg-amber-50 dark:bg-amber-900/20',
  rose: 'from-accent-rose to-rose-700 text-accent-rose bg-rose-50 dark:bg-rose-900/20',
}

export default function StatCard({ label, value, icon: Icon, trend, trendUp, accent = 'primary' }) {
  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="card p-5 relative overflow-hidden">
      <div className={cn('absolute left-0 top-0 h-full w-1 bg-gradient-to-b', accents[accent].split(' ')[0], accents[accent].split(' ')[1])} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-2xl font-display font-bold text-ink dark:text-white mt-1.5">{value}</p>
        </div>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', accents[accent].split(' ').slice(2).join(' '))}>
          <Icon className={cn('w-5 h-5', accents[accent].split(' ')[2])} />
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1 mt-3 text-xs font-medium">
          {trendUp ? <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" /> : <ArrowDownRight className="w-3.5 h-3.5 text-rose-500" />}
          <span className={trendUp ? 'text-emerald-600' : 'text-rose-600'}>{trend}</span>
          <span className="text-slate-400">vs. mois dernier</span>
        </div>
      )}
    </motion.div>
  )
}
