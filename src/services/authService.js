import api from './api'

// Prêt pour le futur back-end. Aucune logique d'authentification réelle
// n'est implémentée côté frontend — voir AuthContext pour le mock.
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
}
