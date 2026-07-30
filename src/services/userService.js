import api from './api'

export const userService = {
  getCurrent: () => api.get('/auth/me'),
  updateProfile: (id, payload) => api.put(`/users/${id}`, payload),
}
