import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Tabs from '../../components/ui/Tabs'
import TaskCard from '../../components/cards/TaskCard'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import DatePicker from '../../components/ui/DatePicker'
import EmptyState from '../../components/common/EmptyState'
import { taskService } from '../../services/taskService'

export default function MesTaches() {
  const [tab, setTab] = useState('Tous')
  const [open, setOpen] = useState(false)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await taskService.getAll()
        setTasks(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les tâches.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const filtered = tab === 'Tous' ? tasks : tasks.filter((t) => {
    const statusLabel = { TODO: 'À faire', IN_PROGRESS: 'En cours', DONE: 'Terminé', BLOCKED: 'Bloqué' }
    return statusLabel[t.status] === tab || t.statut === tab
  })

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

      {loading ? (
        <p className="text-sm text-slate-500 mt-5">Chargement des tâches…</p>
      ) : error ? (
        <p className="text-sm text-rose-500 mt-5">{error}</p>
      ) : filtered.length === 0 ? (
        <div className="mt-5"><EmptyState title="Aucune tâche" description="Aucune tâche trouvée pour ce filtre." /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
          {filtered.map((t) => <TaskCard key={t.id} task={t} />)}
        </div>
      )}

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
