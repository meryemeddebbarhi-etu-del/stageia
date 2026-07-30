import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, GitCommitHorizontal, ClipboardCheck, ShieldAlert, ListTodo, CalendarClock, Users } from 'lucide-react'
import StatCard from '../cards/StatCard'
import { useAuth } from '../../hooks/useAuth'
import { statisticsService } from '../../services/statisticsService'

const FALLBACK_STATS = [
  { label: 'Utilisateurs', value: '—', icon: Users, accent: 'primary' },
  { label: 'Stagiaires', value: '—', icon: GraduationCap, accent: 'teal' },
  { label: 'Encadrants', value: '—', icon: ShieldAlert, accent: 'amber' },
  { label: 'Cohortes', value: '—', icon: ClipboardCheck, accent: 'rose' },
]

export default function StatsGrid() {
  const { user } = useAuth()
  const [stats, setStats] = useState(FALLBACK_STATS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true)
      try {
        const res = await statisticsService.getDashboard()
        const data = res.data.data || {}
        setStats([
          { label: 'Utilisateurs', value: data.totalUsers?.toString() || '0', icon: Users, accent: 'primary' },
          { label: 'Stagiaires', value: data.totalStagiaires?.toString() || '0', icon: GraduationCap, accent: 'teal' },
          { label: 'Encadrants', value: data.totalEncadrants?.toString() || '0', icon: ShieldAlert, accent: 'amber' },
          { label: 'Cohortes', value: data.totalCohortes?.toString() || '0', icon: ClipboardCheck, accent: 'rose' },
        ])
      } catch (err) {
        // Keep fallback values if stats fail to load.
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  if (!user) return null

  return (
    <motion.div
      initial="hidden" animate="show"
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {stats.map((s) => <StatCard key={s.label} {...s} />)}
    </motion.div>
  )
}
