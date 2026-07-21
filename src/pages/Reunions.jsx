import { useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Tabs from '../components/ui/Tabs'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import MeetingCard from '../components/cards/MeetingCard'
import EmptyState from '../components/common/EmptyState'
import MeetingForm from '../components/forms/MeetingForm'
import { REUNIONS } from '../data/reunions'
import { CalendarDays } from 'lucide-react'

export default function Reunions() {
  const [tab, setTab] = useState('Planifiée')
  const [open, setOpen] = useState(false)
  const filtered = REUNIONS.filter((r) => r.statut === tab)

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

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.length === 0 ? (
          <div className="lg:col-span-2"><EmptyState icon={CalendarDays} title="Aucune réunion" description="Aucune réunion dans cette catégorie pour le moment." /></div>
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

      <Modal
        open={open} onClose={() => setOpen(false)} title="Planifier une réunion"
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button><Button type="submit" form="meeting-form" onClick={() => setOpen(false)}>Planifier</Button></>}
      >
        <MeetingForm onSubmit={() => setOpen(false)} />
      </Modal>
    </div>
  )
}
