import { useEffect, useState } from 'react'
import { CheckCircle2, FileText, CalendarDays, ListTodo } from 'lucide-react'
import { notificationService } from '../../services/notificationService'
import { timeAgo } from '../../utils/formatDate'

const ICONS = {
  rapport: FileText,
  reunion: CalendarDays,
  tache: ListTodo,
  autre: CheckCircle2,
}

export default function RecentActivity() {
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadNotifications = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await notificationService.getAll({ limit: 6 })
        setActivities(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les activités récentes.')
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [])

  if (loading) {
    return <div className="card p-5"><p className="text-sm text-slate-500">Chargement de l'activité récente…</p></div>
  }

  if (error) {
    return <div className="card p-5"><p className="text-sm text-rose-500">{error}</p></div>
  }

  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Activité récente</h3>
      <ol className="relative border-l border-slate-100 dark:border-slate-800 ml-2 space-y-5">
        {activities.map((a) => {
          const Icon = ICONS[a.type] || ICONS.autre
          return (
            <li key={a.id} className="ml-5">
              <span className="absolute -left-[9px] w-[18px] h-[18px] rounded-full bg-primary-50 dark:bg-primary-900/40 flex items-center justify-center ring-4 ring-white dark:ring-slate-900">
                <Icon className="w-3 h-3 text-primary-600 dark:text-primary-300" />
              </span>
              <p className="text-sm text-ink dark:text-slate-200">{a.title || a.message}</p>
              <p className="text-xs text-slate-400 mt-0.5">{timeAgo(a.createdAt)}</p>
            </li>
          )
        })}
        {activities.length === 0 && <p className="text-sm text-slate-500">Aucune activité récente.</p>}
      </ol>
    </div>
  )
}
