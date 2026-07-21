import { AlertCircle } from 'lucide-react'
import { TACHES } from '../../data/taches'
import { formatDate } from '../../utils/formatDate'
import { cn } from '../../utils/classNames'

export default function DeadlinesList() {
  const sorted = [...TACHES].filter((t) => t.statut !== 'Terminé').sort((a, b) => new Date(a.echeance) - new Date(b.echeance))
  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Échéances proches</h3>
      <div className="space-y-3">
        {sorted.slice(0, 4).map((t) => {
          const daysLeft = Math.ceil((new Date(t.echeance) - new Date('2026-07-19')) / 86400000)
          const urgent = daysLeft <= 2
          return (
            <div key={t.id} className="flex items-center gap-3">
              <span className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', urgent ? 'bg-rose-50 dark:bg-rose-900/30' : 'bg-slate-100 dark:bg-slate-800')}>
                <AlertCircle className={cn('w-4 h-4', urgent ? 'text-rose-500' : 'text-slate-400')} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-ink dark:text-slate-200 truncate">{t.titre}</p>
                <p className={cn('text-xs', urgent ? 'text-rose-500 font-medium' : 'text-slate-400')}>
                  {formatDate(t.echeance)} {daysLeft >= 0 ? `· J-${daysLeft}` : '· En retard'}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
