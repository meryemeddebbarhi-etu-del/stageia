import api from './api'

// Service prêt pour le back-end réel. En attendant, il n'est pas
// appelé par l'UI : les pages consomment les données mockées de src/data.
export const stagiairesService = {
  getAll: () => api.get('/stagiaires'),
  getById: (id) => api.get(`/stagiaires/${id}`),
  create: (payload) => api.post('/stagiaires', payload),
  update: (id, payload) => api.put(`/stagiaires/${id}`, payload),
  remove: (id) => api.delete(`/stagiaires/${id}`),
}
