import { motion } from 'framer-motion'
import { GraduationCap, GitCommitHorizontal, ClipboardCheck, ShieldAlert, ListTodo, CalendarClock } from 'lucide-react'
import StatCard from '../cards/StatCard'
import { useAuth } from '../../hooks/useAuth'

const ADMIN_STATS = [
  { label: 'Stagiaires actifs', value: '30', icon: GraduationCap, trend: '+4', trendUp: true, accent: 'primary' },
  { label: 'Commits cette semaine', value: '186', icon: GitCommitHorizontal, trend: '+22%', trendUp: true, accent: 'teal' },
  { label: 'Rapports en attente', value: '7', icon: ClipboardCheck, trend: '-2', trendUp: true, accent: 'amber' },
  { label: 'Stagiaires à risque', value: '2', icon: ShieldAlert, trend: '+1', trendUp: false, accent: 'rose' },
]

const ENCADRANT_STATS = [
  { label: 'Mes stagiaires', value: '4', icon: GraduationCap, accent: 'primary' },
  { label: 'Commits cette semaine', value: '38', icon: GitCommitHorizontal, trend: '+12%', trendUp: true, accent: 'teal' },
  { label: 'Rapports à valider', value: '3', icon: ClipboardCheck, accent: 'amber' },
  { label: 'Réunions à venir', value: '2', icon: CalendarClock, accent: 'primary' },
]

const STAGIAIRE_STATS = [
  { label: 'Avancement global', value: '62%', icon: ListTodo, trend: '+8%', trendUp: true, accent: 'primary' },
  { label: 'Tâches en cours', value: '3', icon: ClipboardCheck, accent: 'teal' },
  { label: 'Commits ce mois', value: '24', icon: GitCommitHorizontal, accent: 'amber' },
  { label: 'Prochaine réunion', value: '21 juil.', icon: CalendarClock, accent: 'primary' },
]

export default function StatsGrid() {
  const { user } = useAuth()
  const stats = user?.role === 'admin' ? ADMIN_STATS : user?.role === 'encadrant' ? ENCADRANT_STATS : STAGIAIRE_STATS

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
