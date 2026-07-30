import api from './api'

export const cohortesService = {
  getAll: (params) => api.get('/cohortes', { params }),
}
