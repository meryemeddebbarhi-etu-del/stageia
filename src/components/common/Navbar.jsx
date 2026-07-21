import { Menu, Moon, Search, Sun } from 'lucide-react'
import NotificationDropdown from './NotificationDropdown'
import ProfileDropdown from './ProfileDropdown'
import { useTheme } from '../../hooks/useTheme'

export default function Navbar({ onOpenDrawer, title }) {
  const { dark, toggleDark } = useTheme()

  return (
    <header className="h-16 shrink-0 flex items-center gap-3 px-4 sm:px-6 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur sticky top-0 z-30">
      <button onClick={onOpenDrawer} className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
        <Menu className="w-5 h-5" />
      </button>

      <div className="flex-1 min-w-0">
        {title && <h1 className="font-display font-semibold text-lg text-ink dark:text-white truncate">{title}</h1>}
      </div>

      <div className="hidden md:flex items-center relative w-64">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
        <input
          placeholder="Rechercher…"
          className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 border-none pl-10 pr-3 py-2 text-sm text-ink dark:text-slate-100 placeholder:text-slate-400 focus:ring-2 focus:ring-primary-200 outline-none"
        />
      </div>

      <button onClick={toggleDark} className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">
        {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      <NotificationDropdown />
      <ProfileDropdown />
    </header>
  )
}
