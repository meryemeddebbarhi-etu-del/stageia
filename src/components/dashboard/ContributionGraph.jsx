import { CONTRIBUTION_WEEKS } from '../../data/commits'
import { cn } from '../../utils/classNames'

const levels = ['bg-slate-100 dark:bg-slate-800', 'bg-primary-100 dark:bg-primary-900/40', 'bg-primary-300 dark:bg-primary-700', 'bg-primary-500 dark:bg-primary-500', 'bg-primary-700 dark:bg-primary-400']

export default function ContributionGraph() {
  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Graphe de contribution</h3>
      <p className="text-xs text-slate-400 mb-4">Activité de commits sur les 26 dernières semaines</p>
      <div className="flex gap-1 overflow-x-auto scrollbar-thin pb-1">
        {CONTRIBUTION_WEEKS.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((level, di) => (
              <div key={di} className={cn('w-3 h-3 rounded-[3px]', levels[level])} />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
        <span>Moins</span>
        {levels.map((l, i) => <div key={i} className={cn('w-3 h-3 rounded-[3px]', l)} />)}
        <span>Plus</span>
      </div>
    </div>
  )
}
