import { useEffect, useState } from 'react'
import { Plus, Users, Calendar } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import Badge from '../../components/common/Badge'
import EmptyState from '../../components/common/EmptyState'
import { cohortesService } from '../../services/cohortesService'
import { formatDate } from '../../utils/formatDate'

export default function Cohortes() {
  const [cohortes, setCohortes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadCohortes = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await cohortesService.getAll()
        setCohortes(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les cohortes.')
      } finally {
        setLoading(false)
      }
    }

    loadCohortes()
  }, [])

  return (
    <div>
      <PageHeader
        title="Cohortes"
        description="Groupes de stagiaires par période."
        action={<Button icon={Plus}>Nouvelle cohorte</Button>}
      />

      {loading ? (
        <p className="text-sm text-slate-500">Chargement des cohortes…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : cohortes.length === 0 ? (
        <EmptyState icon={Users} title="Aucune cohorte" description="Aucune cohorte créée pour le moment." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {cohortes.map((c) => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start justify-between">
                <h4 className="font-display font-semibold text-ink dark:text-white">{c.name || c.nom}</h4>
                <Badge>{c.status || c.statut || 'Actif'}</Badge>
              </div>
              <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-3">
                <Calendar className="w-4 h-4" /> {c.startDate || c.dateDebut ? `${formatDate(c.startDate || c.dateDebut)} - ${formatDate(c.endDate || c.dateFin)}` : c.periode || '—'}
              </p>
              <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                <Users className="w-4 h-4" /> {c._count?.stagiaires || c.stagiaireCount || c.stagiaires || 0} stagiaires
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
