import { useState } from 'react'
import { FileArchive, Github, Plus } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Select from '../../components/ui/Select'
import UploadArea from '../../components/forms/UploadArea'
import { JALONS } from '../../data/jalons'
import { formatDate } from '../../utils/formatDate'

const LIVRABLES = [
  { id: 'l1', nom: 'Maquette Figma — StageIA.fig', jalon: 'Cadrage & maquettage', date: '2026-07-09', taille: '3.4 Mo', statut: 'Validé' },
  { id: 'l2', nom: 'Composants UI v1.zip', jalon: 'Sprint 3 — UI & composants', date: '2026-07-17', taille: '1.1 Mo', statut: 'En attente' },
]

export default function Livrables() {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <PageHeader
        title="Livrables"
        description="Dépôt de livrables versionnés, rattachés à un jalon."
        action={<Button icon={Plus} onClick={() => setOpen(true)}>Déposer un livrable</Button>}
      />

      <div className="card p-5 mb-6 flex items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
          <Github className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-ink dark:text-white">github.com/iaai/stageia-frontend</p>
          <p className="text-xs text-slate-400">Dépôt lié — les commits sont récupérés automatiquement pour l'analyse IA</p>
        </div>
        <Button variant="outline" size="sm">Voir sur GitHub</Button>
      </div>

      <div className="space-y-3">
        {LIVRABLES.map((l) => (
          <div key={l.id} className="card p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
              <FileArchive className="w-[18px] h-[18px] text-primary-600 dark:text-primary-300" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink dark:text-white truncate">{l.nom}</p>
              <p className="text-xs text-slate-400">{l.jalon} · {formatDate(l.date)} · {l.taille}</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">{l.statut}</span>
          </div>
        ))}
      </div>

      <Modal
        open={open} onClose={() => setOpen(false)} title="Déposer un livrable"
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button><Button onClick={() => setOpen(false)}>Envoyer</Button></>}
      >
        <div className="space-y-4">
          <Select label="Jalon associé" options={JALONS.map((j) => j.titre)} placeholder="Sélectionner un jalon" />
          <UploadArea />
        </div>
      </Modal>
    </div>
  )
}
