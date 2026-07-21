import { useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Tabs from '../../components/ui/Tabs'
import TaskCard from '../../components/cards/TaskCard'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import DatePicker from '../../components/ui/DatePicker'
import { TACHES } from '../../data/taches'

export default function MesTaches() {
  const [tab, setTab] = useState('Tous')
  const [open, setOpen] = useState(false)

  const filtered = tab === 'Tous' ? TACHES : TACHES.filter((t) => t.statut === tab)

  return (
    <div>
      <PageHeader
        title="Mes tâches"
        description="Vos tâches en kanban, organisées par jalon."
        action={<Button icon={Plus} onClick={() => setOpen(true)}>Nouvelle tâche</Button>}
      />
      <Tabs
        tabs={[{ label: 'Toutes', value: 'Tous' }, { label: 'À faire', value: 'À faire' }, { label: 'En cours', value: 'En cours' }, { label: 'Bloquées', value: 'Bloqué' }, { label: 'Terminées', value: 'Terminé' }]}
        active={tab} onChange={setTab}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
        {filtered.map((t) => <TaskCard key={t.id} task={t} />)}
      </div>

      <Modal
        open={open} onClose={() => setOpen(false)} title="Nouvelle tâche"
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button><Button onClick={() => setOpen(false)}>Créer</Button></>}
      >
        <form className="space-y-4">
          <Input label="Titre de la tâche" placeholder="Ex. Créer le composant Navbar" />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Priorité" options={['Haute', 'Moyenne', 'Basse']} placeholder="Sélectionner" />
            <DatePicker label="Échéance" />
          </div>
        </form>
      </Modal>
    </div>
  )
}
