import api from './api'

export const rapportsService = {
  getAll: () => api.get('/reports'),
  upload: (formData) => api.post('/reports', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  download: (id) => api.get(`/reports/${id}/download`, { responseType: 'blob' }),
}
