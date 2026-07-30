import { useEffect, useState } from 'react'
import { GitBranch, Circle, RefreshCw, Github } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Button from '../components/ui/Button'
import Badge from '../components/common/Badge'
import GitCommitCard from '../components/cards/GitCommitCard'
import ContributionGraph from '../components/dashboard/ContributionGraph'
import AISummaryCard from '../components/dashboard/AISummaryCard'
import EmptyState from '../components/common/EmptyState'
import { gitService } from '../services/gitService'
import { formatDateTime } from '../utils/formatDate'
import { useAuth } from '../hooks/useAuth'

export default function Git() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const [repo, setRepo] = useState(null)
  const [commits, setCommits] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadGitData = async () => {
      setLoading(true)
      setError('')
      try {
        const stageId = user?.stagiaire?.stageId || user?.stage?.id
        if (!stageId) {
          setLoading(false)
          return
        }
        const repoRes = await gitService.getRepoForStage(stageId)
        const repoData = repoRes.data.data || repoRes.data
        setRepo(repoData)

        if (repoData?.id) {
          const commitsRes = await gitService.listCommits(repoData.id)
          setCommits(commitsRes.data.data || commitsRes.data || [])
        }
      } catch (err) {
        if (err?.response?.status === 404) {
          setError('')
        } else {
          setError(err?.response?.data?.message || 'Impossible de charger les données Git.')
        }
      } finally {
        setLoading(false)
      }
    }

    loadGitData()
  }, [user])

  return (
    <div>
      <PageHeader
        title={isAdmin ? 'Git Monitoring' : 'Git'}
        description="Suivi en lecture seule des commits et de l'activité du dépôt."
        action={<Button variant="outline" icon={RefreshCw}>Actualiser</Button>}
      />

      {loading && <p className="text-sm text-slate-500">Chargement du dépôt Git…</p>}

      {error && <p className="text-sm text-rose-500">{error}</p>}

      {!loading && !error && !repo && (
        <EmptyState icon={Github} title="Aucun dépôt lié" description="Aucun dépôt Git n'est associé à votre profil. Contactez votre administrateur pour lier un dépôt." />
      )}

      {repo && (
        <>
          <div className="card p-5 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                  <GitBranch className="w-5 h-5 text-primary-600 dark:text-primary-300" />
                </div>
                <div>
                  <p className="font-display font-semibold text-ink dark:text-white">{repo.name || repo.nom}</p>
                  <p className="text-xs text-slate-400">Branche par défaut : {repo.defaultBranch || repo.branche || 'main'} · {repo.visibility || repo.visibilite || 'privé'}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <p className="font-display font-bold text-ink dark:text-white">{commits.length || repo.commits || 0}</p>
                  <p className="text-xs text-slate-400">commits</p>
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-ink dark:text-white">{repo.contributors || repo.contributeurs || repo.contributeurCount || 0}</p>
                  <p className="text-xs text-slate-400">contributeur(s)</p>
                </div>
                <Badge>{repo.status || repo.statut || 'Actif'}</Badge>
              </div>
            </div>
            {repo.lastActivity && (
              <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
                <Circle className="w-2 h-2 fill-emerald-500 text-emerald-500" /> Dernière activité : {formatDateTime(repo.lastActivity || repo.derniereActivite)}
              </p>
            )}
          </div>

          {isAdmin && (
            <div className="mb-6">
              <AISummaryCard
                title="Analyse d'activité Git (IA)"
                text="La cadence de commits reste régulière sur l'ensemble des dépôts suivis."
                sources={['API GitHub — dépôts suivis', 'Historique 30 jours']}
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 card p-5">
              <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Derniers commits</h3>
              <p className="text-xs text-slate-400 mb-2">Lecture seule via l'API GitHub/GitLab</p>
              <div className="mt-2">
                {commits.length === 0 && <p className="text-sm text-slate-500">Aucun commit trouvé.</p>}
                {commits.map((c) => <GitCommitCard key={c.id} commit={c} />)}
              </div>
            </div>
            <ContributionGraph />
          </div>
        </>
      )}
    </div>
  )
}
