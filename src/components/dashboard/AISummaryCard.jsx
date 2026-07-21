import AIPulse from '../common/AIPulse'

export default function AISummaryCard({ title = "Résumé généré par l'IA", text, sources = [] }) {
  return (
    <div className="card p-5 bg-gradient-to-br from-primary-50/60 to-white dark:from-primary-900/20 dark:to-slate-900 border-primary-100 dark:border-primary-900/40">
      <div className="flex items-center gap-2.5 mb-3">
        <AIPulse size="sm" />
        <h3 className="font-display font-semibold text-ink dark:text-white text-sm">{title}</h3>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{text}</p>
      {sources.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {sources.map((s) => (
            <span key={s} className="text-[11px] px-2 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500">{s}</span>
          ))}
        </div>
      )}
    </div>
  )
}
