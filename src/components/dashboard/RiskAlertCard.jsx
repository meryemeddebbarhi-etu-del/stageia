import { ShieldAlert } from 'lucide-react'
import Avatar from '../ui/Avatar'

export default function RiskAlertCard({ name, reason }) {
  return (
    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-900/15 border border-rose-100 dark:border-rose-900/30">
      <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-900/40 flex items-center justify-center shrink-0">
        <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-300" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink dark:text-white">{name}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{reason}</p>
      </div>
    </div>
  )
}
