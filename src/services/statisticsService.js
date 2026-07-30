import api from './api'

export const statisticsService = {
  getDashboard: () => api.get('/statistics/dashboard'),
}
