import { Plus, Mail } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { ENCADRANTS } from '../../data/encadrants'

export default function Encadrants() {
  return (
    <div>
      <PageHeader
        title="Encadrants"
        description="Liste des encadrants techniques et leur charge de suivi."
        action={<Button icon={Plus}>Ajouter un encadrant</Button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {ENCADRANTS.map((e) => (
          <div key={e.id} className="card p-5">
            <div className="flex items-center gap-3">
              <Avatar name={e.nom} size="lg" />
              <div className="min-w-0">
                <p className="font-medium text-ink dark:text-white truncate">{e.nom}</p>
                <p className="text-xs text-slate-400 truncate">{e.pole}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-2xl font-display font-bold text-primary-700 dark:text-primary-300">{e.stagiaires}</p>
                <p className="text-xs text-slate-400">stagiaires encadrés</p>
              </div>
              <Button size="sm" variant="ghost" icon={Mail} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
