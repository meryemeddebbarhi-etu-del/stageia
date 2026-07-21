import { GitBranch, Star, Circle, RefreshCw } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Button from '../components/ui/Button'
import Badge from '../components/common/Badge'
import GitCommitCard from '../components/cards/GitCommitCard'
import ContributionGraph from '../components/dashboard/ContributionGraph'
import AISummaryCard from '../components/dashboard/AISummaryCard'
import { COMMITS, REPO_INFO } from '../data/commits'
import { formatDateTime } from '../utils/formatDate'
import { useAuth } from '../hooks/useAuth'

export default function Git() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'

  return (
    <div>
      <PageHeader
        title={isAdmin ? 'Git Monitoring' : 'Git'}
        description="Suivi en lecture seule des commits et de l'activité du dépôt."
        action={<Button variant="outline" icon={RefreshCw}>Actualiser</Button>}
      />

      <div className="card p-5 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
              <GitBranch className="w-5 h-5 text-primary-600 dark:text-primary-300" />
            </div>
            <div>
              <p className="font-display font-semibold text-ink dark:text-white">{REPO_INFO.nom}</p>
              <p className="text-xs text-slate-400">Branche par défaut : {REPO_INFO.branche} · {REPO_INFO.visibilite}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="text-center">
              <p className="font-display font-bold text-ink dark:text-white">{REPO_INFO.commits}</p>
              <p className="text-xs text-slate-400">commits</p>
            </div>
            <div className="text-center">
              <p className="font-display font-bold text-ink dark:text-white">{REPO_INFO.contributeurs}</p>
              <p className="text-xs text-slate-400">contributeur(s)</p>
            </div>
            <Badge>{REPO_INFO.statut}</Badge>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
          <Circle className="w-2 h-2 fill-emerald-500 text-emerald-500" /> Dernière activité : {formatDateTime(REPO_INFO.derniereActivite)}
        </p>
      </div>

      {isAdmin && (
        <div className="mb-6">
          <AISummaryCard
            title="Analyse d'activité Git (IA)"
            text="La cadence de commits reste régulière sur l'ensemble des dépôts suivis, à l'exception du dépôt audit-secu (aucune activité depuis 6 jours), ce qui corrobore le niveau de risque élevé signalé pour Youssef Amine."
            sources={['API GitHub — 12 dépôts suivis', 'Historique 30 jours']}
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-5">
          <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Derniers commits</h3>
          <p className="text-xs text-slate-400 mb-2">Lecture seule via l'API GitHub/GitLab</p>
          <div className="mt-2">
            {COMMITS.map((c) => <GitCommitCard key={c.id} commit={c} />)}
          </div>
        </div>
        <ContributionGraph />
      </div>
    </div>
  )
}
