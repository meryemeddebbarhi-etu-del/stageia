import api from './api'

export const evaluationsService = {
  getAll: () => api.get('/evaluations'),
  create: (payload) => api.post('/evaluations', payload),
}
