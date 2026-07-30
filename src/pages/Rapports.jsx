import { useEffect, useMemo, useState } from 'react'
import { Plus, FileText } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import ReportCard from '../components/cards/ReportCard'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import UploadArea from '../components/forms/UploadArea'
import EmptyState from '../components/common/EmptyState'
import { rapportsService } from '../services/rapportsService'

const FILTERS = ['Tous', 'Hebdomadaire', 'Mi-parcours', 'Final']
const TYPE_MAP = {
  Tous: null,
  Hebdomadaire: 'WEEKLY',
  'Mi-parcours': 'MONTHLY',
  Final: 'FINAL',
}

const STATUS_LABELS = {
  SUBMITTED: 'Soumis',
  UNDER_REVIEW: 'En révision',
  VALIDATED: 'Validé',
  REJECTED: 'Refusé',
}

export default function Rapports() {
  const [uploadOpen, setUploadOpen] = useState(false)
  const [preview, setPreview] = useState(null)
  const [typeFilter, setTypeFilter] = useState('Tous')
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadReports = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await rapportsService.getAll()
        setReports(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les rapports.')
      } finally {
        setLoading(false)
      }
    }

    loadReports()
  }, [])

  const filteredReports = useMemo(() => {
    const targetType = TYPE_MAP[typeFilter]
    return reports
      .filter((report) => !targetType || report.type === targetType)
      .map((report) => ({
        ...report,
        titre: report.title,
        auteur: report.submittedBy ? `${report.submittedBy.firstName} ${report.submittedBy.lastName}` : report.submittedBy?.email || 'Utilisateur',
        date: report.createdAt,
        taille: report.fileSize ? `${(report.fileSize / 1024 / 1024).toFixed(1)} Mo` : '—',
        statut: STATUS_LABELS[report.status] || report.status,
      }))
  }, [reports, typeFilter])

  return (
    <div>
      <PageHeader
        title="Rapports"
        description="Rapports hebdomadaires, de mi-parcours et finaux."
        action={<Button icon={Plus} onClick={() => setUploadOpen(true)}>Déposer un rapport</Button>}
      />

      <div className="flex gap-2 mb-4">
        {FILTERS.map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-3.5 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
              typeFilter === t ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400'
            }`}
          >{t}</button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Chargement des rapports…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : filteredReports.length === 0 ? (
        <EmptyState icon={FileText} title="Aucun rapport" description="Aucun rapport ne correspond à ce filtre." />
      ) : (
        <div className="space-y-3">
          {filteredReports.map((r) => <ReportCard key={r.id} report={r} onPreview={() => setPreview(r)} />)}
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
