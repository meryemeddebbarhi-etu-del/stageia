import { useEffect, useMemo, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { taskService } from '../../services/taskService'
import { formatDate } from '../../utils/formatDate'
import { cn } from '../../utils/classNames'

export default function DeadlinesList() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await taskService.getAll()
        setTasks(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les échéances.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const sorted = useMemo(() => {
    return [...tasks]
      .filter((t) => t.status !== 'DONE' && t.dueDate)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 4)
  }, [tasks])

  const now = new Date()

  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Échéances proches</h3>
      {loading ? (
        <p className="text-sm text-slate-500">Chargement des échéances…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : sorted.length === 0 ? (
        <p className="text-sm text-slate-500">Aucune échéance rapprochée.</p>
      ) : (
        <div className="space-y-3">
          {sorted.map((t) => {
            const dueDate = new Date(t.dueDate)
            const daysLeft = Math.ceil((dueDate - now) / 86400000)
            const urgent = daysLeft <= 2
            return (
              <div key={t.id} className="flex items-center gap-3">
                <span className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', urgent ? 'bg-rose-50 dark:bg-rose-900/30' : 'bg-slate-100 dark:bg-slate-800')}>
                  <AlertCircle className={cn('w-4 h-4', urgent ? 'text-rose-500' : 'text-slate-400')} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink dark:text-slate-200 truncate">{t.title}</p>
                  <p className={cn('text-xs', urgent ? 'text-rose-500 font-medium' : 'text-slate-400')}>
                    {formatDate(t.dueDate)} {daysLeft >= 0 ? `· J-${daysLeft}` : '· En retard'}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
