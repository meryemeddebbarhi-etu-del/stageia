import { useEffect, useState } from 'react'
import { Plus, Mail } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { encadrantService } from '../../services/encadrantService'

export default function Encadrants() {
  const [encadrants, setEncadrants] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadEncadrants = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await encadrantService.getAll()
        setEncadrants(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les encadrants.')
      } finally {
        setLoading(false)
      }
    }

    loadEncadrants()
  }, [])

  return (
    <div>
      <PageHeader
        title="Encadrants"
        description="Liste des encadrants techniques et leur charge de suivi."
        action={<Button icon={Plus}>Ajouter un encadrant</Button>}
      />

      {error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {encadrants.map((e) => (
            <div key={e.id} className="card p-5">
              <div className="flex items-center gap-3">
                <Avatar name={`${e.user.firstName} ${e.user.lastName}`} size="lg" />
                <div className="min-w-0">
                  <p className="font-medium text-ink dark:text-white truncate">{`${e.user.firstName} ${e.user.lastName}`}</p>
                  <p className="text-xs text-slate-400 truncate">{e.department || e.specialty || 'Encadrant'}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-2xl font-display font-bold text-primary-700 dark:text-primary-300">{e.stagiaires?.length ?? '—'}</p>
                  <p className="text-xs text-slate-400">stagiaires encadrés</p>
                </div>
                <Button size="sm" variant="ghost" icon={Mail} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
