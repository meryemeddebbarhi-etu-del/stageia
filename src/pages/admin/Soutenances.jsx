import PageHeader from '../../components/common/PageHeader'
import Badge from '../../components/common/Badge'
import Avatar from '../../components/ui/Avatar'
import Button from '../../components/ui/Button'
import { Plus, Calendar, Users } from 'lucide-react'
import { STAGIAIRES } from '../../data/stagiaires'

const SOUTENANCES = [
  { id: 'sd1', stagiaire: STAGIAIRES[6], date: '2026-08-20T10:00:00', jury: ['Sara Bennani', 'Yassine El Amrani', 'Salma Idrissi'], statut: 'Planifiée' },
  { id: 'sd2', stagiaire: STAGIAIRES[7], date: '2026-01-30T14:00:00', jury: ['Sara Bennani', 'Imane Fassi'], statut: 'Terminée' },
]

export default function Soutenances() {
  return (
    <div>
      <PageHeader
        title="Soutenances"
        description="Organisation, convocation et suivi des soutenances de stage."
        action={<Button icon={Plus}>Programmer une soutenance</Button>}
      />
      <div className="space-y-4">
        {SOUTENANCES.map((s) => (
          <div key={s.id} className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <Avatar name={s.stagiaire.nom} size="lg" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-ink dark:text-white">{s.stagiaire.nom}</p>
                <Badge>{s.statut}</Badge>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{s.stagiaire.sujet}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(s.date).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })}</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Jury : {s.jury.join(', ')}</span>
              </div>
            </div>
            <Button variant="outline" size="sm">Détails</Button>
          </div>
        ))}
      </div>
    </div>
  )
}
