import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'
import Navbar from '../components/common/Navbar'
import MobileDrawer from '../components/common/MobileDrawer'
import { NAV_ITEMS } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { user } = useAuth()
  const location = useLocation()

  const items = NAV_ITEMS[user?.role] || []
  const current = items.find((i) => location.pathname.startsWith(i.to))

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="hidden lg:block shrink-0">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </div>
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenDrawer={() => setDrawerOpen(true)} title={current?.label} />
        <main className="flex-1 overflow-y-auto scrollbar-thin p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
