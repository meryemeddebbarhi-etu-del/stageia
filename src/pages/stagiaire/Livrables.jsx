import { useState } from 'react'
import { FileArchive, Github, Plus } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Select from '../../components/ui/Select'
import UploadArea from '../../components/forms/UploadArea'
import EmptyState from '../../components/common/EmptyState'
import { formatDate } from '../../utils/formatDate'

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

      <EmptyState icon={FileArchive} title="Aucun livrable" description="Aucun livrable déposé pour le moment. Utilisez le bouton ci-dessus pour en déposer un." />

      <Modal
        open={open} onClose={() => setOpen(false)} title="Déposer un livrable"
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button><Button onClick={() => setOpen(false)}>Envoyer</Button></>}
      >
        <div className="space-y-4">
          <Select label="Jalon associé" options={[]} placeholder="Sélectionner un jalon" />
          <UploadArea />
        </div>
      </Modal>
    </div>
  )
}
