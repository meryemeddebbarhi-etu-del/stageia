import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { COHORT_DISTRIBUTION } from '../../data/activities'

export default function RiskDistributionChart() {
  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Répartition par niveau de risque</h3>
      <p className="text-xs text-slate-400 mb-2">Détection automatique par l'IA</p>
      <ResponsiveContainer width="100%" height={230}>
        <PieChart>
          <Pie data={COHORT_DISTRIBUTION} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
            {COHORT_DISTRIBUTION.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
