import { motion } from 'framer-motion'
import StatsGrid from '../components/dashboard/StatsGrid'
import ProgressChart from '../components/dashboard/ProgressChart'
import RiskDistributionChart from '../components/dashboard/RiskDistributionChart'
import TasksOverview from '../components/dashboard/TasksOverview'
import RecentActivity from '../components/dashboard/RecentActivity'
import UpcomingMeetings from '../components/dashboard/UpcomingMeetings'
import DeadlinesList from '../components/dashboard/DeadlinesList'
import AISummaryCard from '../components/dashboard/AISummaryCard'
import { useAuth } from '../hooks/useAuth'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-display font-bold text-ink dark:text-white">
          {user?.role === 'stagiaire' ? `Bonjour ${user.name.split(' ')[0]} 👋` : `Bonjour ${user?.name?.split(' ')[0]} 👋`}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {user?.role === 'admin' && "Voici la vue d'ensemble de toutes les cohortes StageIA aujourd'hui."}
          {user?.role === 'encadrant' && "Voici l'avancement de vos stagiaires aujourd'hui."}
          {user?.role === 'stagiaire' && "Voici où vous en êtes sur votre stage aujourd'hui."}
        </p>
      </div>

      <StatsGrid />

      {user?.role === 'admin' && (
        <AISummaryCard
          text="Sur les 30 stagiaires actifs, 24 progressent conformément au planning. Youssef Amine (Audit sécurité) et Omar Sabir (Analytics RH) montrent un ralentissement d'activité Git depuis 6 jours — une relance est recommandée."
          sources={['Commits GitHub — 7 derniers jours', 'Rapports hebdomadaires', 'Jalons déclarés']}
        />
      )}
      {user?.role === 'encadrant' && (
        <AISummaryCard
          text="Nour Chafik et Salma Nejjar avancent au-delà du rythme prévu. Adam Berrada accuse un léger retard sur le module de recommandation : aucun commit depuis 3 jours."
          sources={['Commits GitHub — 7 derniers jours', 'Rapports de Nour, Adam']}
        />
      )}
      {user?.role === 'stagiaire' && (
        <AISummaryCard
          title="Votre résumé de la semaine"
          text="Vous avez terminé 3 tâches sur 5 cette semaine, avec un avancement du Sprint 3 à 65%. Pensez à finaliser le rapport hebdomadaire avant vendredi."
          sources={['Vos commits', 'Vos tâches déclarées']}
        />
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ProgressChart />
        </div>
        <RiskDistributionChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TasksOverview />
        <RecentActivity />
        <div className="space-y-6">
          <UpcomingMeetings />
          <DeadlinesList />
        </div>
      </div>
    </motion.div>
  )
}
