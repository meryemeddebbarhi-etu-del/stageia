import api from './api'

export const encadrantService = {
  getAll: (params) => api.get('/encadrants', { params }),
  getById: (id) => api.get(`/encadrants/${id}`),
  getAssignedStagiaires: (id, params) => api.get(`/encadrants/${id}/stagiaires`, { params }),
}
