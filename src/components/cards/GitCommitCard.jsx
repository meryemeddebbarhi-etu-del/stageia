import { GitCommitHorizontal, GitBranch } from 'lucide-react'
import { timeAgo } from '../../utils/formatDate'

export default function GitCommitCard({ commit }) {
  return (
    <div className="flex gap-3 py-3.5 border-b border-slate-50 dark:border-slate-800/60 last:border-0">
      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
        <GitCommitHorizontal className="w-4 h-4 text-slate-500 dark:text-slate-400" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-ink dark:text-slate-100">{commit.message}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-400">
          <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">{commit.hash}</code>
          <span className="flex items-center gap-1"><GitBranch className="w-3 h-3" /> {commit.branche}</span>
          <span>{commit.auteur}</span>
          <span>{timeAgo(commit.date)}</span>
          <span className="text-emerald-600">+{commit.additions}</span>
          <span className="text-rose-500">-{commit.suppressions}</span>
        </div>
      </div>
    </div>
  )
}
