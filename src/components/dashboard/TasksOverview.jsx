import { useEffect, useMemo, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { taskService } from '../../services/taskService'

const COLORS = { 'À faire': '#94A3B8', 'En cours': '#2748D6', 'Terminé': '#10B981', 'Bloqué': '#E11D48' }
const STATUS_MAP = {
  TODO: 'À faire',
  IN_PROGRESS: 'En cours',
  DONE: 'Terminé',
  BLOCKED: 'Bloqué',
}

export default function TasksOverview() {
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
        setError(err?.response?.data?.message || 'Impossible de charger les tâches.')
      } finally {
        setLoading(false)
      }
    }
    loadTasks()
  }, [])

  const data = useMemo(() => {
    const counts = tasks.reduce((acc, task) => {
      const label = STATUS_MAP[task.status] || task.status
      acc[label] = (acc[label] || 0) + 1
      return acc
    }, {})
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [tasks])

  if (loading) {
    return <div className="card p-5"><p className="text-sm text-slate-500">Chargement des tâches…</p></div>
  }

  if (error) {
    return <div className="card p-5"><p className="text-sm text-rose-500">{error}</p></div>
  }

  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Aperçu des tâches</h3>
      <p className="text-xs text-slate-400 mb-2">Répartition par statut</p>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={data} margin={{ left: -18, right: 8 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }} />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry) => <Cell key={entry.name} fill={COLORS[entry.name] || '#94A3B8'} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
