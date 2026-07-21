import { createContext, useState } from 'react'
import { USERS } from '../data/users'

export const AuthContext = createContext(null)

// Authentification simulée : aucune vérification réelle, aucune base
// de données. On stocke juste "quel utilisateur mock est actif" pour
// permettre de prévisualiser les 3 rôles de la plateforme.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const login = (role) => {
    const found = USERS.find((u) => u.role === role) || USERS[0]
    setUser(found)
    return found
  }

  const logout = () => setUser(null)

  const switchRole = (role) => {
    const found = USERS.find((u) => u.role === role)
    if (found) setUser(found)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}
