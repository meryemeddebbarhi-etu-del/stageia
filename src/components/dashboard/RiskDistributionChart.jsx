import { useEffect, useMemo, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { taskService } from '../../services/taskService'

const CATEGORY_MAP = {
  TODO: { name: 'Haut', color: '#E11D48' },
  BLOCKED: { name: 'Orange', color: '#F59E0B' },
  IN_PROGRESS: { name: 'Vert', color: '#10B981' },
  DONE: { name: 'Vert', color: '#10B981' },
}

export default function RiskDistributionChart() {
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
        setError(err?.response?.data?.message || 'Impossible de charger les données de risque.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const data = useMemo(() => {
    const counts = tasks.reduce((acc, task) => {
      const key = CATEGORY_MAP[task.status]?.name || 'Orange'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: Object.values(CATEGORY_MAP).find((entry) => entry.name === name)?.color || '#F59E0B',
    }))
  }, [tasks])

  if (loading) {
    return <div className="card p-5"><p className="text-sm text-slate-500">Chargement des données de risque…</p></div>
  }

  if (error) {
    return <div className="card p-5"><p className="text-sm text-rose-500">{error}</p></div>
  }

  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Répartition par niveau de risque</h3>
      <p className="text-xs text-slate-400 mb-2">Détection automatique par l'IA</p>
      <ResponsiveContainer width="100%" height={230}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
            {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
