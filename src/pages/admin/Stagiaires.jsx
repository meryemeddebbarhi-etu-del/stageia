import { useEffect, useMemo, useState } from 'react'
import { Plus, Mail, Eye } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import DataTable from '../../components/tables/DataTable'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/common/Badge'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import ProgressBar from '../../components/ui/ProgressBar'
import { stagiairesService } from '../../services/stagiairesService'
import { cohortesService } from '../../services/cohortesService'
import { RISK_STYLES } from '../../utils/constants'
import { cn } from '../../utils/classNames'

export default function Stagiaires() {
  const [stagiaires, setStagiaires] = useState([])
  const [cohortes, setCohortes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError('')
      try {
        const [stagiairesRes, cohortesRes] = await Promise.all([
          stagiairesService.getAll(),
          cohortesService.getAll(),
        ])
        setStagiaires(stagiairesRes.data.data || [])
        setCohortes(cohortesRes.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les stagiaires.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const rows = useMemo(
    () => stagiaires.map((s) => ({
      id: s.id,
      nom: `${s.user.firstName} ${s.user.lastName}`,
      email: s.user.email,
      sujet: s.fieldOfStudy || s.school || '—',
      cohorte: s.cohorte?.name || '—',
      encadrant: s.encadrant ? `${s.encadrant.user.firstName} ${s.encadrant.user.lastName}` : '—',
      avancement: 0,
      risque: 'Orange',
      statut: 'En cours',
    })),
    [stagiaires]
  )

  const columns = [
    {
      key: 'nom', label: 'Stagiaire', sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={r.nom} size="sm" />
          <div>
            <p className="font-medium">{r.nom}</p>
            <p className="text-xs text-slate-400">{r.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'sujet', label: 'Sujet de stage', render: (r) => <span className="line-clamp-1 max-w-xs block">{r.sujet}</span> },
    { key: 'cohorte', label: 'Cohorte', sortable: true },
    { key: 'encadrant', label: 'Encadrant', sortable: true },
    {
      key: 'avancement', label: 'Avancement', sortable: true,
      render: (r) => <div className="w-28"><ProgressBar value={r.avancement} showLabel /></div>,
    },
    {
      key: 'risque', label: 'Risque',
      render: (r) => (
        <span className="flex items-center gap-1.5 text-xs font-medium">
          <span className={cn('w-2 h-2 rounded-full', RISK_STYLES[r.risque].dot)} />
          {RISK_STYLES[r.risque].label}
        </span>
      ),
    },
    { key: 'statut', label: 'Statut', render: (r) => <Badge>{r.statut}</Badge> },
  ]

  return (
    <div>
      <PageHeader
        title="Stagiaires"
        description="Référentiel de tous les stagiaires, toutes cohortes confondues."
        action={<Button icon={Plus} onClick={() => setModalOpen(true)}>Ajouter un stagiaire</Button>}
      />

      <DataTable
        data={rows}
        columns={columns}
        searchKeys={['nom', 'sujet', 'encadrant', 'email']}
        searchPlaceholder="Rechercher un stagiaire…"
        filters={[
          { key: 'cohorte', label: 'Cohorte', options: cohortes.map((c) => c.name) },
          { key: 'statut', label: 'Statut', options: ['En cours', 'Terminé', 'En retard'] },
        ]}
        pageSize={6}
        loading={loading}
        emptyMessage={error || 'Aucun stagiaire trouvé.'}
        actions={(row) => (
          <div className="flex justify-end gap-1">
            <Button size="sm" variant="ghost" icon={Eye} onClick={() => setSelected(row)} />
            <Button size="sm" variant="ghost" icon={Mail} />
          </div>
        )}
      />

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Fiche stagiaire" size="md">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar name={selected.nom} size="lg" />
              <div>
                <p className="font-display font-semibold text-ink dark:text-white">{selected.nom}</p>
                <p className="text-sm text-slate-400">{selected.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-slate-400 text-xs mb-1">Sujet</p><p className="text-ink dark:text-slate-200">{selected.sujet}</p></div>
              <div><p className="text-slate-400 text-xs mb-1">Encadrant</p><p className="text-ink dark:text-slate-200">{selected.encadrant}</p></div>
              <div><p className="text-slate-400 text-xs mb-1">Cohorte</p><p className="text-ink dark:text-slate-200">{selected.cohorte}</p></div>
              <div><p className="text-slate-400 text-xs mb-1">Dépôt Git</p><p className="text-ink dark:text-slate-200">{selected.depot || '—'}</p></div>
            </div>
            <div>
              <p className="text-slate-400 text-xs mb-1">Avancement</p>
              <ProgressBar value={selected.avancement} showLabel />
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={modalOpen} onClose={() => setModalOpen(false)} title="Ajouter un stagiaire"
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Annuler</Button><Button onClick={() => setModalOpen(false)}>Enregistrer</Button></>}
      >
        <form className="space-y-4">
          <Input label="Nom complet" placeholder="Ex. Nour Chafik" />
          <Input label="E-mail" type="email" placeholder="prenom.nom@iaai-academy.ma" />
          <Select label="Cohorte" options={cohortes.map((c) => c.name)} placeholder="Sélectionner une cohorte" />
          <Input label="Sujet de stage" placeholder="Ex. Plateforme StageIA — Frontend React" />
        </form>
      </Modal>
    </div>
  )
}
