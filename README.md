# StageIA — Frontend

Plateforme interne de gestion des stagiaires, augmentée par l'IA, pour **IAAI Academy**.
Ce dépôt contient **uniquement le frontend** (React 19 + Vite + Tailwind CSS), avec des
données 100% mockées. Aucune authentification réelle, aucune base de données.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez http://localhost:5173 — vous arrivez sur l'écran de connexion. Choisissez un rôle
(Stagiaire / Encadrant / Admin) puis cliquez sur **Se connecter** (aucune vérification réelle).

## Structure

```
src/
 ├── assets/           
 ├── components/
 │     ├── common/      Sidebar, Navbar, dropdowns, badges, états vides…
 │     ├── dashboard/    Widgets du tableau de bord (stats, graphes, activité)
 │     ├── forms/        Formulaires (connexion, réunion, upload…)
 │     ├── tables/       DataTable réutilisable (recherche, tri, pagination, filtres)
 │     ├── cards/        Cartes métier (réunion, tâche, stagiaire, rapport, évaluation…)
 │     └── ui/           Primitives UI (Button, Input, Select, Modal, Tabs…)
 ├── layouts/           AuthLayout, DashboardLayout
 ├── pages/             Une page par route, organisée par rôle (admin/encadrant/stagiaire)
 ├── routes/            AppRoutes + ProtectedRoute (garde de rôle, mock)
 ├── services/          Instance Axios + services prêts pour le futur back-end Express
 ├── hooks/             useAuth, useTheme, useTable, useDebounce
 ├── context/           AuthContext (mock), ThemeContext (mode sombre)
 ├── utils/             Constantes de navigation, formatage de dates, classNames
 └── data/              Toutes les données mockées (stagiaires, réunions, commits…)
```

## Connexion au futur back-end

Le dossier `src/services/` est prêt à être branché sur une API Express + Prisma +
Supabase PostgreSQL :

- `services/api.js` contient l'instance Axios centrale. L'URL de base vient de
  `import.meta.env.VITE_API_URL` (jamais codée en dur) — définissez-la dans un fichier
  `.env` local (`VITE_API_URL=http://localhost:4000/api`).
- Chaque domaine métier a son propre service (`stagiairesService`, `reunionsService`,
  `rapportsService`, `evaluationsService`, `gitService`, `aiService`, `authService`).
- Les pages consomment aujourd'hui les données de `src/data/` ; il suffira de remplacer
  ces imports par des appels aux services une fois le back-end disponible.

## Notes

- **Aucune authentification réelle** : `AuthContext` simule une connexion selon le rôle choisi.
- **Design** : palette bleu/blanc, typographies Space Grotesk (titres) + Inter (texte),
  cartes arrondies, ombres douces, micro-animations Framer Motion.
- **Mode sombre** disponible via le bouton dans la barre de navigation.
- **Recharts** est utilisé pour tous les graphiques (aires, barres, camemberts, radar).
