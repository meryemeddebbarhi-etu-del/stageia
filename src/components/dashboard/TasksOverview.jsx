import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { TASKS_BY_STATUS } from '../../data/activities'

const COLORS = { 'À faire': '#94A3B8', 'En cours': '#2748D6', 'Terminé': '#10B981', 'Bloqué': '#E11D48' }

export default function TasksOverview() {
  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Aperçu des tâches</h3>
      <p className="text-xs text-slate-400 mb-2">Répartition par statut</p>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={TASKS_BY_STATUS} margin={{ left: -18, right: 8 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }} />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {TASKS_BY_STATUS.map((entry) => <Cell key={entry.name} fill={COLORS[entry.name]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
