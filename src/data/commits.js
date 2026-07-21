export const COMMITS = [
  { id: 'g1', hash: 'a3f9c1e', message: 'feat: ajout du composant DataTable avec tri et pagination', auteur: 'Nour Chafik', date: '2026-07-18T16:42:00', branche: 'feature/data-table', additions: 214, suppressions: 12 },
  { id: 'g2', hash: '7bd41aa', message: 'fix: correction du responsive sur la sidebar mobile', auteur: 'Nour Chafik', date: '2026-07-17T11:05:00', branche: 'feature/sidebar', additions: 48, suppressions: 20 },
  { id: 'g3', hash: 'e10c2d9', message: 'feat: intégration du dashboard admin avec Recharts', auteur: 'Nour Chafik', date: '2026-07-16T09:30:00', branche: 'feature/dashboard', additions: 302, suppressions: 5 },
  { id: 'g4', hash: '2f88b7c', message: 'chore: mise en place de Tailwind et des tokens de design', auteur: 'Nour Chafik', date: '2026-07-14T15:12:00', branche: 'main', additions: 96, suppressions: 0 },
  { id: 'g5', hash: '9c14fa2', message: 'docs: rédaction du README et du cahier des charges résumé', auteur: 'Nour Chafik', date: '2026-07-12T18:00:00', branche: 'main', additions: 60, suppressions: 3 },
]

export const REPO_INFO = {
  nom: 'iaai/stageia-frontend', branche: 'main', visibilite: 'Privé',
  derniereActivite: '2026-07-18T16:42:00', commits: 47, contributeurs: 1, statut: 'Actif',
}

export const CONTRIBUTION_WEEKS = Array.from({ length: 26 }, (_, w) =>
  Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
)
