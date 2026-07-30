import api from './api'

export const meetingService = {
  getAll: (params) => api.get('/meetings', { params }),
  create: (payload) => api.post('/meetings', payload),
}
