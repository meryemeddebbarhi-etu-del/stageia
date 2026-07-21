import { GitBranch, Mail } from 'lucide-react'
import Avatar from '../ui/Avatar'
import Badge from '../common/Badge'
import ProgressBar from '../ui/ProgressBar'
import { RISK_STYLES } from '../../utils/constants'
import { cn } from '../../utils/classNames'

export default function StudentCard({ student, onClick }) {
  const risk = RISK_STYLES[student.risque]
  return (
    <button onClick={onClick} className="card p-5 text-left w-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar name={student.nom} />
          <div>
            <p className="font-medium text-sm text-ink dark:text-white">{student.nom}</p>
            <p className="text-xs text-slate-400">{student.cohorte}</p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-xs">
          <span className={cn('w-2 h-2 rounded-full', risk.dot)} />
        </span>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-2">{student.sujet}</p>
      <div className="mt-3">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
          <span>Avancement</span><span>{student.avancement}%</span>
        </div>
        <ProgressBar value={student.avancement} />
      </div>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
        <Badge>{student.statut}</Badge>
        <span className="flex items-center gap-1 text-xs text-slate-400"><GitBranch className="w-3.5 h-3.5" /> {student.depot.split('/').slice(-1)}</span>
      </div>
    </button>
  )
}
