import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { WEEKLY_PROGRESS } from '../../data/activities'

export default function ProgressChart() {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-ink dark:text-white">Évolution de l'avancement</h3>
          <p className="text-xs text-slate-400">Comparaison prévu vs réalisé, par semaine</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={WEEKLY_PROGRESS} margin={{ left: -18, right: 8 }}>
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
