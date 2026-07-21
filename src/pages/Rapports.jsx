import { useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import ReportCard from '../components/cards/ReportCard'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import UploadArea from '../components/forms/UploadArea'
import EmptyState from '../components/common/EmptyState'
import { RAPPORTS } from '../data/rapports'
import { FileText } from 'lucide-react'

export default function Rapports() {
  const [uploadOpen, setUploadOpen] = useState(false)
  const [preview, setPreview] = useState(null)
  const [typeFilter, setTypeFilter] = useState('Tous')

  const filtered = typeFilter === 'Tous' ? RAPPORTS : RAPPORTS.filter((r) => r.type === typeFilter)

  return (
    <div>
      <PageHeader
        title="Rapports"
        description="Rapports hebdomadaires, de mi-parcours et finaux."
        action={<Button icon={Plus} onClick={() => setUploadOpen(true)}>Déposer un rapport</Button>}
      />

      <div className="flex gap-2 mb-4">
        {['Tous', 'Hebdomadaire', 'Mi-parcours', 'Final'].map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-3.5 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
              typeFilter === t ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400'
            }`}
          >{t}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={FileText} title="Aucun rapport" description="Aucun rapport ne correspond à ce filtre." />
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => <ReportCard key={r.id} report={r} onPreview={() => setPreview(r)} />)}
        </div>
      )}

      <Modal
        open={uploadOpen} onClose={() => setUploadOpen(false)} title="Déposer un rapport"
        footer={<><Button variant="outline" onClick={() => setUploadOpen(false)}>Annuler</Button><Button onClick={() => setUploadOpen(false)}>Envoyer</Button></>}
      >
        <div className="space-y-4">
          <Select label="Type de rapport" options={['Hebdomadaire', 'Mi-parcours', 'Final']} placeholder="Sélectionner un type" />
          <UploadArea multiple={false} />
        </div>
      </Modal>

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview?.titre} size="lg">
        {preview && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 h-96 flex items-center justify-center bg-slate-50 dark:bg-slate-800/40">
            <div className="text-center text-slate-400">
              <FileText className="w-10 h-10 mx-auto mb-2" />
              <p className="text-sm">Aperçu du document — {preview.taille}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
