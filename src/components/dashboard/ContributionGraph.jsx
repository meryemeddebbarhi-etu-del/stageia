import { useEffect, useMemo, useState } from 'react'
import { cn } from '../../utils/classNames'
import { taskService } from '../../services/taskService'

const levels = ['bg-slate-100 dark:bg-slate-800', 'bg-primary-100 dark:bg-primary-900/40', 'bg-primary-300 dark:bg-primary-700', 'bg-primary-500 dark:bg-primary-500', 'bg-primary-700 dark:bg-primary-400']

function buildWeeks(tasks) {
  const now = new Date()
  const startDate = new Date(now)
  startDate.setDate(now.getDate() - 26 * 7)

  const weekCounts = Array.from({ length: 26 }, () => 0)

  tasks.forEach((task) => {
    const date = new Date(task.createdAt || task.dueDate)
    if (isNaN(date)) return
    const diff = Math.floor((date - startDate) / (1000 * 60 * 60 * 24 * 7))
    if (diff >= 0 && diff < 26) {
      weekCounts[diff] += 1
    }
  })

  const maxCount = Math.max(...weekCounts, 1)
  return weekCounts.map((count) => Math.min(4, Math.floor((count / maxCount) * 4)))
}

export default function ContributionGraph() {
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
        setError(err?.response?.data?.message || 'Impossible de charger les contributions.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const contributionWeeks = useMemo(() => {
    const levelsArray = buildWeeks(tasks)
    return Array.from({ length: 26 }, (_, i) => levelsArray.slice(i, i + 1))
  }, [tasks])

  if (loading) {
    return <div className="card p-5"><p className="text-sm text-slate-500">Chargement du graphe de contribution…</p></div>
  }

  if (error) {
    return <div className="card p-5"><p className="text-sm text-rose-500">{error}</p></div>
  }

  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Graphe de contribution</h3>
      <p className="text-xs text-slate-400 mb-4">Activité de commits sur les 26 dernières semaines</p>
      <div className="flex gap-1 overflow-x-auto scrollbar-thin pb-1">
        {contributionWeeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((level, di) => (
              <div key={di} className={cn('w-3 h-3 rounded-[3px]', levels[level])} />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
        <span>Moins</span>
        {levels.map((l, i) => <div key={i} className={cn('w-3 h-3 rounded-[3px]', l)} />)}
        <span>Plus</span>
      </div>
    </div>
  )
}
