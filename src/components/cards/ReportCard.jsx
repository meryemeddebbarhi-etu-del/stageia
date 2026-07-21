import { Download, Eye, FileText } from 'lucide-react'
import Badge from '../common/Badge'
import Button from '../ui/Button'
import { formatDate } from '../../utils/formatDate'

export default function ReportCard({ report, onPreview }) {
  return (
    <div className="card p-4 flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
        <FileText className="w-5 h-5 text-primary-600 dark:text-primary-300" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink dark:text-white truncate">{report.titre}</p>
        <p className="text-xs text-slate-400 mt-0.5">{report.auteur} · {formatDate(report.date)} · {report.taille}</p>
      </div>
      <Badge>{report.statut}</Badge>
      <div className="flex items-center gap-1 shrink-0">
        <Button size="sm" variant="ghost" icon={Eye} onClick={onPreview} />
        <Button size="sm" variant="ghost" icon={Download} />
      </div>
    </div>
  )
}
