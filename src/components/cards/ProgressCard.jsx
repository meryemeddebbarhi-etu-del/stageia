import ProgressBar from '../ui/ProgressBar'
import { formatDate } from '../../utils/formatDate'
import Badge from '../common/Badge'

export default function ProgressCard({ jalon }) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-sm text-ink dark:text-white">{jalon.titre}</h4>
        <Badge>{jalon.statut}</Badge>
      </div>
      <div className="mt-3">
        <ProgressBar value={jalon.avancement} showLabel />
      </div>
      <p className="text-xs text-slate-400 mt-2">Cible : {formatDate(jalon.dateCible)}</p>
    </div>
  )
}
