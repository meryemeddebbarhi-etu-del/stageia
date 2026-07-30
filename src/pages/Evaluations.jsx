import { useEffect, useState } from 'react'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'
import PageHeader from '../components/common/PageHeader'
import EvaluationCard from '../components/cards/EvaluationCard'
import EmptyState from '../components/common/EmptyState'
import { evaluationsService } from '../services/evaluationsService'
import { ClipboardCheck } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function Evaluations() {
  const { user } = useAuth()
  const [evaluations, setEvaluations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadEvaluations = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await evaluationsService.getAll()
        setEvaluations(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les évaluations.')
      } finally {
        setLoading(false)
      }
    }

    loadEvaluations()
  }, [])

  const data = user?.role === 'stagiaire' ? evaluations.filter((e) => e.stagiaireId === user?.stagiaire?.id) : evaluations

  return (
    <div>
      <PageHeader title="Évaluations" description="Grilles d'évaluation, notes et retours des encadrants." />

      {loading ? (
        <p className="text-sm text-slate-500">Chargement des évaluations…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : data.length === 0 ? (
        <EmptyState icon={ClipboardCheck} title="Aucune évaluation" description="Aucune évaluation disponible pour le moment." />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {data.map((ev) => (
            <div key={ev.id} className="space-y-4">
              <EvaluationCard evaluation={ev} />
              {ev.criteres && ev.criteres.length > 0 && (
                <div className="card p-5">
                  <h4 className="font-display font-semibold text-sm text-ink dark:text-white mb-2">Radar de progression</h4>
                  <ResponsiveContainer width="100%" height={220}>
                    <RadarChart data={ev.criteres} outerRadius={80}>
                      <PolarGrid stroke="#E2E8F0" />
                      <PolarAngleAxis dataKey="nom" tick={{ fontSize: 11, fill: '#64748B' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 20]} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                      <Radar dataKey="note" stroke="#2748D6" fill="#2748D6" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
