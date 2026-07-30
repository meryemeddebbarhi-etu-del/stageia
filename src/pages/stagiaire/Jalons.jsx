import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import ProgressCard from '../../components/cards/ProgressCard'
import EmptyState from '../../components/common/EmptyState'
import { taskService } from '../../services/taskService'
import { Milestone } from 'lucide-react'

export default function Jalons() {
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
        setError(err?.response?.data?.message || 'Impossible de charger les jalons.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const milestones = useMemo(() => {
    const groups = {}
    tasks.forEach((task) => {
      const key = task.milestone || task.category || 'Général'
      if (!groups[key]) groups[key] = { id: key, titre: key, taches: [], progress: 0 }
      groups[key].taches.push(task)
    })
    Object.values(groups).forEach((g) => {
      const done = g.taches.filter((t) => t.status === 'DONE' || t.status === 'Terminé').length
      g.progress = g.taches.length ? Math.round((done / g.taches.length) * 100) : 0
    })
    return Object.values(groups)
  }, [tasks])

  return (
    <div>
      <PageHeader title="Jalons" description="Suivi de la comparaison prévu vs réalisé pour chaque jalon du stage." />

      {loading ? (
        <p className="text-sm text-slate-500">Chargement des jalons…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : milestones.length === 0 ? (
        <EmptyState icon={Milestone} title="Aucun jalon" description="Aucun jalon défini pour le moment." />
      ) : (
        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
          <div className="space-y-4">
            {milestones.map((j) => (
              <div key={j.id} className="sm:pl-10 relative">
                <span className="hidden sm:block absolute left-2.5 top-5 w-3 h-3 rounded-full bg-primary-600 ring-4 ring-white dark:ring-slate-950" />
                <ProgressCard jalon={j} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
