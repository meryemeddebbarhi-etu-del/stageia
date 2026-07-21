import { Plus, Users, Calendar } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import Badge from '../../components/common/Badge'
import { COHORTES } from '../../data/cohortes'

export default function Cohortes() {
  return (
    <div>
      <PageHeader
        title="Cohortes"
        description="Groupes de stagiaires par période."
        action={<Button icon={Plus}>Nouvelle cohorte</Button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {COHORTES.map((c) => (
          <div key={c.id} className="card p-5">
            <div className="flex items-start justify-between">
              <h4 className="font-display font-semibold text-ink dark:text-white">{c.nom}</h4>
              <Badge>{c.statut}</Badge>
            </div>
            <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-3">
              <Calendar className="w-4 h-4" /> {c.periode}
            </p>
            <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              <Users className="w-4 h-4" /> {c.stagiaires} stagiaires
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
