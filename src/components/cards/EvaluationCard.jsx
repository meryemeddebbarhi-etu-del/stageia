import Avatar from '../ui/Avatar'
import ProgressBar from '../ui/ProgressBar'

export default function EvaluationCard({ evaluation }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar name={evaluation.stagiaire} />
          <div>
            <p className="font-medium text-sm text-ink dark:text-white">{evaluation.stagiaire}</p>
            <p className="text-xs text-slate-400">{evaluation.periode} · par {evaluation.evaluateur}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-display font-bold text-primary-700 dark:text-primary-300">{evaluation.note}<span className="text-sm text-slate-400">/20</span></p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {evaluation.criteres.map((c) => (
          <div key={c.nom}>
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>{c.nom}</span><span>{c.note}/20</span>
            </div>
            <ProgressBar value={(c.note / 20) * 100} size="sm" />
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Feedback</p>
        <p className="text-sm text-slate-600 dark:text-slate-300">{evaluation.feedback}</p>
      </div>
    </div>
  )
}
