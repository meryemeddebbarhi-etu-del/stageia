import { Bell, CalendarDays, FileText, GitCommit, ShieldAlert, ClipboardCheck } from 'lucide-react'
import { timeAgo } from '../../utils/formatDate'
import { cn } from '../../utils/classNames'

const ICONS = { rapport: FileText, alerte: ShieldAlert, reunion: CalendarDays, evaluation: ClipboardCheck, git: GitCommit }

export default function NotificationCard({ notification }) {
  const Icon = ICONS[notification.type] || Bell
  return (
    <div className={cn('card p-4 flex gap-3', !notification.lu && 'border-primary-200 dark:border-primary-800')}>
      <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
        <Icon className="w-[18px] h-[18px] text-primary-600 dark:text-primary-300" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-ink dark:text-white">{notification.titre}</p>
          {!notification.lu && <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />}
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{notification.description}</p>
        <p className="text-xs text-slate-400 mt-1.5">{timeAgo(notification.date)}</p>
      </div>
    </div>
  )
}
