import { useEffect, useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import StudentCard from '../../components/cards/StudentCard'
import Modal from '../../components/ui/Modal'
import ProgressBar from '../../components/ui/ProgressBar'
import Avatar from '../../components/ui/Avatar'
import EmptyState from '../../components/common/EmptyState'
import { encadrantService } from '../../services/encadrantService'
import { useAuth } from '../../hooks/useAuth'
import { GraduationCap } from 'lucide-react'

export default function MesStagiaires() {
  const { user } = useAuth()
  const [selected, setSelected] = useState(null)
  const [stagiaires, setStagiaires] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadStagiaires = async () => {
      if (!user?.id) return
      setLoading(true)
      setError('')
      try {
        const res = await encadrantService.getAssignedStagiaires(user.id)
        setStagiaires(res.data.data || res.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger vos stagiaires.')
      } finally {
        setLoading(false)
      }
    }

    loadStagiaires()
  }, [user])

  return (
    <div>
      <PageHeader title="Mes stagiaires" description="Les stagiaires que vous encadrez actuellement." />

      {loading ? (
        <p className="text-sm text-slate-500">Chargement de vos stagiaires…</p>
      ) : error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : stagiaires.length === 0 ? (
        <EmptyState icon={GraduationCap} title="Aucun stagiaire" description="Vous n'encadrez aucun stagiaire pour le moment." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {stagiaires.map((s) => (
            <StudentCard key={s.id} student={{
              id: s.id,
              nom: `${s.user?.firstName || ''} ${s.user?.lastName || ''}`.trim(),
              email: s.user?.email,
              sujet: s.fieldOfStudy || s.sujet || '—',
              avancement: s.progress || s.avancement || 0,
              risque: s.risk || s.risque || 'Vert',
            }} onClick={() => setSelected(s)} />
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Fiche stagiaire">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar name={`${selected.user?.firstName || ''} ${selected.user?.lastName || ''}`} size="lg" />
              <div>
                <p className="font-display font-semibold text-ink dark:text-white">{`${selected.user?.firstName || ''} ${selected.user?.lastName || ''}`}</p>
                <p className="text-sm text-slate-400">{selected.user?.email}</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">{selected.fieldOfStudy || selected.sujet || '—'}</p>
            <ProgressBar value={selected.progress || selected.avancement || 0} showLabel />
          </div>
        )}
      </Modal>
    </div>
  )
}
