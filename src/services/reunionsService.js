import api from './api'

export const reunionsService = {
  getAll: (params) => api.get('/meetings', { params }),
  create: (payload) => api.post('/meetings', payload),
  update: (id, payload) => api.patch(`/meetings/${id}`, payload),
  remove: (id) => api.delete(`/meetings/${id}`),
}
