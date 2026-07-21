import { Clock, User, Video } from 'lucide-react'
import Badge from '../common/Badge'
import Button from '../ui/Button'

export default function MeetingCard({ meeting }) {
  const date = new Date(meeting.date)
  return (
    <div className="card p-5 flex gap-4">
      <div className="w-14 shrink-0 text-center rounded-xl bg-primary-50 dark:bg-primary-900/30 py-2">
        <p className="text-[10px] uppercase text-primary-500 font-semibold">{date.toLocaleDateString('fr-FR', { month: 'short' })}</p>
        <p className="text-lg font-display font-bold text-primary-700 dark:text-primary-300">{date.getDate()}</p>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-medium text-ink dark:text-white text-sm truncate">{meeting.titre}</h4>
          <Badge>{meeting.statut}</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} · {meeting.duree}</span>
          <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {meeting.avec}</span>
        </div>
        {meeting.statut === 'Planifiée' && (
          <Button size="sm" variant="secondary" icon={Video} className="mt-3">Rejoindre</Button>
        )}
      </div>
    </div>
  )
}
