import { REUNIONS } from '../../data/reunions'
import MeetingCard from '../cards/MeetingCard'

export default function UpcomingMeetings() {
  const upcoming = REUNIONS.filter((r) => r.statut === 'Planifiée').slice(0, 2)
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-semibold text-ink dark:text-white">Prochaines réunions</h3>
      </div>
      <div className="space-y-3">
        {upcoming.map((m) => <MeetingCard key={m.id} meeting={m} />)}
      </div>
    </div>
  )
}
