import { Flag } from 'lucide-react'
import Badge from '../common/Badge'
import ProgressBar from '../ui/ProgressBar'
import { formatDate } from '../../utils/formatDate'

const priorityColor = { Haute: 'text-rose-500', Moyenne: 'text-amber-500', Basse: 'text-slate-400' }

export default function TaskCard({ task }) {
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-slate-400 mb-1">{task.jalon}</p>
          <h4 className="font-medium text-sm text-ink dark:text-white">{task.titre}</h4>
        </div>
        <Badge>{task.statut}</Badge>
      </div>
      <div className="mt-3">
        <ProgressBar value={task.progression} />
      </div>
      <div className="flex items-center justify-between mt-3 text-xs text-slate-500 dark:text-slate-400">
        <span className={`flex items-center gap-1 font-medium ${priorityColor[task.priorite]}`}>
          <Flag className="w-3.5 h-3.5" /> {task.priorite}
        </span>
        <span>Échéance : {formatDate(task.echeance)}</span>
      </div>
    </div>
  )
}
