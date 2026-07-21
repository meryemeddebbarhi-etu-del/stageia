import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'
import PageHeader from '../components/common/PageHeader'
import EvaluationCard from '../components/cards/EvaluationCard'
import { EVALUATIONS } from '../data/evaluations'
import { useAuth } from '../hooks/useAuth'

export default function Evaluations() {
  const { user } = useAuth()
  const data = user?.role === 'stagiaire' ? EVALUATIONS.filter((e) => e.stagiaire === 'Nour Chafik') : EVALUATIONS

  return (
    <div>
      <PageHeader title="Évaluations" description="Grilles d'évaluation, notes et retours des encadrants." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {data.map((ev) => (
          <div key={ev.id} className="space-y-4">
            <EvaluationCard evaluation={ev} />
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
          </div>
        ))}
      </div>
    </div>
  )
}
