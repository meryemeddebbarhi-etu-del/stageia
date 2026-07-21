import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import Logo from './Logo'
import { NAV_ITEMS, ROLE_LABELS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'
import { cn } from '../../utils/classNames'

export default function Sidebar({ collapsed, onToggle, mobile = false, onNavigate }) {
  const { user } = useAuth()
  const items = NAV_ITEMS[user?.role] || []

  return (
    <aside
      className={cn(
        'h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 transition-[width] duration-200',
        mobile ? 'w-72' : collapsed ? 'w-[76px]' : 'w-64'
      )}
    >
      <div className={cn('flex items-center h-16 px-4 shrink-0', collapsed && !mobile && 'justify-center')}>
        <Logo collapsed={collapsed && !mobile} />
      </div>

      <div className="px-3 mb-2">
        {!collapsed || mobile ? (
          <div className="px-3 py-2 rounded-xl bg-primary-50 dark:bg-primary-900/30">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-300">
              {ROLE_LABELS[user?.role]}
            </p>
          </div>
        ) : null}
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                collapsed && !mobile && 'justify-center px-2',
                isActive
                  ? 'bg-primary-600 text-white shadow-soft'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-ink dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
              )
            }
          >
            <item.icon className="w-[18px] h-[18px] shrink-0" />
            {(!collapsed || mobile) && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {!mobile && (
        <div className="p-3 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onToggle}
            className="w-full flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 transition-colors"
          >
            {collapsed ? <PanelLeftOpen className="w-[18px] h-[18px]" /> : <PanelLeftClose className="w-[18px] h-[18px]" />}
            {!collapsed && <span>Réduire</span>}
          </button>
        </div>
      )}
    </aside>
  )
}
