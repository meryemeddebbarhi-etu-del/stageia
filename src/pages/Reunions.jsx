import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Tabs from '../components/ui/Tabs'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import MeetingCard from '../components/cards/MeetingCard'
import EmptyState from '../components/common/EmptyState'
import MeetingForm from '../components/forms/MeetingForm'
import { meetingService } from '../services/meetingService'

const STATUS_LABELS = {
  SCHEDULED: 'Planifiée',
  COMPLETED: 'Terminée',
  CANCELLED: 'Annulée',
}

export default function Reunions() {
  const [tab, setTab] = useState('Planifiée')
  const [open, setOpen] = useState(false)
  const [meetings, setMeetings] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadMeetings = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await meetingService.getAll()
        setMeetings(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les réunions.')
      } finally {
        setLoading(false)
      }
    }

    loadMeetings()
  }, [])

  const formattedMeetings = useMemo(
    () => meetings.map((meeting) => ({
      ...meeting,
      titre: meeting.title,
      date: meeting.scheduledAt,
      duree: `${meeting.durationMinutes} min`,
      avec: meeting.participants?.map((p) => `${p.user.firstName} ${p.user.lastName}`).join(', ') || 'Aucun participant',
      statut: STATUS_LABELS[meeting.status] || meeting.status,
      ordreDuJour: meeting.description ? [meeting.description] : [],
    })),
    [meetings]
  )

  const filtered = formattedMeetings.filter((r) => r.statut === tab)

  return (
    <div>
      <PageHeader
        title="Réunions"
        description="Ordre du jour, comptes-rendus et décisions."
        action={<Button icon={Plus} onClick={() => setOpen(true)}>Planifier une réunion</Button>}
      />

      <Tabs
        tabs={[{ label: 'À venir', value: 'Planifiée' }, { label: 'Terminées', value: 'Terminée' }]}
        active={tab} onChange={setTab}
      />

      {loading ? (
        <p className="text-sm text-slate-500">Chargement des réunions…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : (
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.length === 0 ? (
            <div className="lg:col-span-2"><EmptyState title="Aucune réunion" description="Aucune réunion dans cette catégorie pour le moment." /></div>
          ) : filtered.map((r) => (
            <div key={r.id}>
              <MeetingCard meeting={r} />
              {r.ordreDuJour?.length > 0 && (
                <div className="card p-4 mt-2 text-sm">
                  <p className="text-xs font-medium text-slate-400 mb-2">Ordre du jour</p>
                  <ul className="space-y-1 list-disc list-inside text-slate-600 dark:text-slate-300">
                    {r.ordreDuJour.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal
        open={open} onClose={() => setOpen(false)} title="Planifier une réunion"
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button><Button type="submit" form="meeting-form" onClick={() => setOpen(false)}>Planifier</Button></>}
      >
        <MeetingForm onSubmit={() => setOpen(false)} />
      </Modal>
    </div>
  )
}
