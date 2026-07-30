import api from './api'

export const stagiairesService = {
  getAll: (params) => api.get('/', { params }),
  getById: (id) => api.get(`/stagiaires/${id}`),
  create: (payload) => api.post('/stagiaires', payload),
  update: (id, payload) => api.put(`/stagiaires/${id}`, payload),
  remove: (id) => api.delete(`/stagiaires/${id}`),
}
