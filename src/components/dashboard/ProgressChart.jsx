import { useEffect, useMemo, useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { taskService } from '../../services/taskService'

const WEEK_NAMES = ['-5 sem.', '-4 sem.', '-3 sem.', '-2 sem.', '-1 sem.', 'Cette semaine']

export default function ProgressChart() {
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
        setError(err?.response?.data?.message || 'Impossible de charger les données de progression.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const data = useMemo(() => {
    const now = new Date()
    const buckets = Array.from({ length: 6 }, () => ({ sum: 0, count: 0 }))

    tasks.forEach((task) => {
      const date = new Date(task.createdAt || task.dueDate || now)
      const diff = Math.floor((date - now) / (1000 * 60 * 60 * 24 * 7))
      const index = Math.min(Math.max(5 + diff, 0), 5)
      buckets[index].sum += task.progress ?? 0
      buckets[index].count += 1
    })

    return buckets.map((bucket, index) => ({
      semaine: WEEK_NAMES[index],
      avancement: bucket.count ? Math.round(bucket.sum / bucket.count) : 0,
    }))
  }, [tasks])

  if (loading) {
    return <div className="card p-5"><p className="text-sm text-slate-500">Chargement de l'avancement…</p></div>
  }

  if (error) {
    return <div className="card p-5"><p className="text-sm text-rose-500">{error}</p></div>
  }

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-ink dark:text-white">Évolution de l'avancement</h3>
          <p className="text-xs text-slate-400">Comparaison prévu vs réalisé, par semaine</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data} margin={{ left: -18, right: 8 }}>
          <defs>
            <linearGradient id="colorAvancement" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2748D6" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#2748D6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="semaine" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }}
            formatter={(v) => [`${v}%`, 'Avancement']}
          />
          <Area type="monotone" dataKey="avancement" stroke="#2748D6" strokeWidth={2.5} fill="url(#colorAvancement)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
