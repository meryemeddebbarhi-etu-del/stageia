import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated, loading } = useAuth()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (loading || !user) return <div className="flex items-center justify-center h-64"><p className="text-sm text-slate-500">Chargement…</p></div>
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/dashboard" replace />

  return <Outlet />
}
