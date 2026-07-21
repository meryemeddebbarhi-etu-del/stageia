import { CheckCircle2, FileText, GitCommitHorizontal, ListTodo, Sparkles, CalendarDays } from 'lucide-react'
import { RECENT_ACTIVITIES } from '../../data/activities'
import { timeAgo } from '../../utils/formatDate'

const ICONS = { livrable: FileText, rapport: CheckCircle2, ia: Sparkles, tache: ListTodo, reunion: CalendarDays }

export default function RecentActivity() {
  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-4">Activité récente</h3>
      <ol className="relative border-l border-slate-100 dark:border-slate-800 ml-2 space-y-5">
        {RECENT_ACTIVITIES.map((a) => {
          const Icon = ICONS[a.type] || GitCommitHorizontal
          return (
            <li key={a.id} className="ml-5">
              <span className="absolute -left-[9px] w-[18px] h-[18px] rounded-full bg-primary-50 dark:bg-primary-900/40 flex items-center justify-center ring-4 ring-white dark:ring-slate-900">
                <Icon className="w-3 h-3 text-primary-600 dark:text-primary-300" />
              </span>
              <p className="text-sm text-ink dark:text-slate-200">{a.texte}</p>
              <p className="text-xs text-slate-400 mt-0.5">{timeAgo(a.temps)}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
