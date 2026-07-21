import axios from 'axios'

// Instance Axios centrale — prête à être connectée au futur back-end
// Express + Prisma + Supabase PostgreSQL. L'URL ne doit jamais être
// codée en dur : elle vient des variables d'environnement Vite.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// Emplacement prévu pour l'injection du token d'authentification
// une fois la vraie authentification back-end branchée.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('stageia_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Point central de gestion d'erreurs (toasts, redirection 401, etc.)
    return Promise.reject(error)
  }
)

export default api
