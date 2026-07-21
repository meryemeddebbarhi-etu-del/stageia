import api from './api'

export const reunionsService = {
  getAll: () => api.get('/reunions'),
  create: (payload) => api.post('/reunions', payload),
  update: (id, payload) => api.put(`/reunions/${id}`, payload),
  remove: (id) => api.delete(`/reunions/${id}`),
}
