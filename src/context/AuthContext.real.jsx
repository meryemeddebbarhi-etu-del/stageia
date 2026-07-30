import { createContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'
import api from '../services/api'
import { ROLE_LABELS } from '../utils/constants'

export const AuthContext = createContext(null)

function normalizeUser(user) {
  if (!user) return null
  const role = (user.role || '').toLowerCase()
  return {
    ...user,
    role,
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
    title: ROLE_LABELS[role] || role || '',
  }
}

// Real authentication: call the backend and store the access token in localStorage.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem('stageia_token') || '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Keep axios defaults in sync with token state and persist token
  useEffect(() => {
    if (accessToken) {
      localStorage.setItem('stageia_token', accessToken)
      api.defaults.headers.common.Authorization = `Bearer ${accessToken}`
    } else {
      localStorage.removeItem('stageia_token')
      delete api.defaults.headers.common.Authorization
    }
  }, [accessToken])

  // On mount, if we already have a token, try to fetch current user profile
  useEffect(() => {
    const init = async () => {
      if (!accessToken) return
      setLoading(true)
      try {
        const res = await authService.me()
        const currentUser = normalizeUser(res?.data?.data || res?.data || null)
        setUser(currentUser)
      } catch (err) {
        console.error('Failed to load current user', err)
        setError(err?.response?.data?.message || err.message)
        setAccessToken('')
      } finally {
        setLoading(false)
      }
    }
    init()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const res = await authService.login(email, password)
      const token = res?.data?.data?.accessToken || res?.data?.access_token || res?.data?.accessToken || res?.data?.token
      const userFromServer = normalizeUser(res?.data?.data?.user || res?.data?.user || null)
      if (!token) throw new Error('No access token returned by server')
      setAccessToken(token)
      setUser(userFromServer)
      return { user: userFromServer, accessToken: token }
    } catch (err) {
      const message = err?.response?.data?.message || err?.message || 'Login failed'
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (e) {
      // ignore server errors on logout
    }
    setAccessToken('')
    setUser(null)
    setError(null)
  }

  const value = useMemo(
    () => ({ user, accessToken, loading, error, login, logout, isAuthenticated: !!accessToken }),
    [user, accessToken, loading, error]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
