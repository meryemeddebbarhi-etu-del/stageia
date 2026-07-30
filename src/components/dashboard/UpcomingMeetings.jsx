import { useEffect, useMemo, useState } from 'react'
import MeetingCard from '../cards/MeetingCard'
import { meetingService } from '../../services/meetingService'

const STATUS_LABELS = {
  SCHEDULED: 'Planifiée',
  COMPLETED: 'Terminée',
  CANCELLED: 'Annulée',
}

export default function UpcomingMeetings() {
  const [meetings, setMeetings] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadMeetings = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await meetingService.getAll({ status: 'SCHEDULED' })
        setMeetings(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les réunions.')
      } finally {
        setLoading(false)
      }
    }

    loadMeetings()
  }, [])

  const upcoming = useMemo(
    () => meetings.slice(0, 2).map((meeting) => ({
      ...meeting,
      titre: meeting.title,
      date: meeting.scheduledAt,
      duree: `${meeting.durationMinutes} min`,
      avec: meeting.participants?.map((p) => `${p.user.firstName} ${p.user.lastName}`).join(', ') || 'Aucun participant',
      statut: STATUS_LABELS[meeting.status] || meeting.status,
    })),
    [meetings]
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-semibold text-ink dark:text-white">Prochaines réunions</h3>
      </div>
      {loading ? (
        <p className="text-sm text-slate-500">Chargement des réunions…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : (
        <div className="space-y-3">
          {upcoming.map((m) => <MeetingCard key={m.id} meeting={m} />)}
          {upcoming.length === 0 && <p className="text-sm text-slate-500">Aucune réunion planifiée.</p>}
        </div>
      )}
    </div>
  )
}
