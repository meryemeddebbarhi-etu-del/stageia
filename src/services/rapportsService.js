import api from './api'

export const rapportsService = {
  getAll: () => api.get('/rapports'),
  upload: (formData) => api.post('/rapports/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  download: (id) => api.get(`/rapports/${id}/download`, { responseType: 'blob' }),
}
