import { useEffect, useState } from 'react'
import { Bell, CalendarDays, FileText, GitCommit, ShieldAlert, ClipboardCheck } from 'lucide-react'
import Dropdown from '../ui/Dropdown'
import { notificationService } from '../../services/notificationService'
import { timeAgo } from '../../utils/formatDate'
import { cn } from '../../utils/classNames'

const ICONS = { rapport: FileText, alerte: ShieldAlert, reunion: CalendarDays, evaluation: ClipboardCheck, git: GitCommit }

export default function NotificationDropdown() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadNotifications = async () => {
      setLoading(true)
      try {
        const res = await notificationService.getAll({ limit: 6 })
        setNotifications(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les notifications.')
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [])

  const unread = notifications.filter((n) => !n.isRead).length

  return (
    <Dropdown
      panelClassName="w-80 sm:w-96"
      trigger={
        <button className="relative p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">
          <Bell className="w-5 h-5" />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
          )}
        </button>
      }
    >
      <div className="flex items-center justify-between px-2 py-1.5">
        <p className="font-display font-semibold text-sm text-ink dark:text-white">Notifications</p>
        <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">{unread} non lues</span>
      </div>
      <div className="max-h-80 overflow-y-auto scrollbar-thin mt-1">
        {loading ? (
          <p className="px-4 py-3 text-sm text-slate-500">Chargement...</p>
        ) : error ? (
          <p className="px-4 py-3 text-sm text-rose-500">{error}</p>
        ) : notifications.map((n) => {
          const Icon = ICONS[n.type] || Bell
          return (
            <div key={n.id} className={cn('flex gap-3 px-2 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 cursor-pointer', !n.isRead && 'bg-primary-50/50 dark:bg-primary-900/10')}>
              <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/40 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-primary-600 dark:text-primary-300" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink dark:text-slate-100 truncate">{n.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{n.message}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{timeAgo(n.createdAt)}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Dropdown>
  )
}
