import { LogOut, Settings, UserCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Dropdown from '../ui/Dropdown'
import Avatar from '../ui/Avatar'
import { useAuth } from '../../hooks/useAuth'

export default function ProfileDropdown() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  if (!user) return null

  return (
    <Dropdown
      panelClassName="w-64"
      trigger={
        <button className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <Avatar name={user.name} size="sm" />
          <div className="hidden sm:block text-left leading-tight">
            <p className="text-sm font-medium text-ink dark:text-white">{user.name}</p>
            <p className="text-xs text-slate-400">{user.title}</p>
          </div>
        </button>
      }
    >
      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
        <p className="text-sm font-medium text-ink dark:text-white">{user.name}</p>
        <p className="text-xs text-slate-400">{user.email}</p>
      </div>
      <button onClick={() => navigate('/profil')} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800">
        <UserCircle className="w-4 h-4" /> Mon profil
      </button>
      <button onClick={() => navigate('/parametres')} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800">
        <Settings className="w-4 h-4" /> Paramètres
      </button>
      <button onClick={() => { logout(); navigate('/login') }} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20">
        <LogOut className="w-4 h-4" /> Déconnexion
      </button>
    </Dropdown>
  )
}
