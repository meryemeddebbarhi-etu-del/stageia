import api from './api'

// Lecture seule — l'IA et la plateforme ne font que consommer les
// commits/branches via l'API GitHub/GitLab, jamais d'écriture.
export const gitService = {
  getRepoInfo: (stagiaireId) => api.get(`/git/${stagiaireId}/repo`),
  getCommits: (stagiaireId) => api.get(`/git/${stagiaireId}/commits`),
}
