import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GitBranch, ShieldCheck, Sparkles } from 'lucide-react'
import Logo from '../components/common/Logo'

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white dark:bg-slate-950">
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <Logo className="mb-10" />
          <Outlet />
        </div>
      </div>

      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 p-12 flex-col justify-between">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-accent-teal/10 blur-3xl" />

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Augmentée par l'IA
          </span>
          <h2 className="text-3xl xl:text-4xl font-display font-bold text-white leading-tight">
            Un espace unique pour piloter chaque stage, du Git jusqu'à la soutenance.
          </h2>
          <p className="text-primary-100 mt-4 max-w-md">
            Réunions, avancement, rapports et évaluations — centralisés, avec des résumés et alertes générés automatiquement.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }} className="relative grid grid-cols-2 gap-4">
          {[
            { icon: GitBranch, label: 'Suivi Git en temps réel' },
            { icon: ShieldCheck, label: 'Données cloisonnées par rôle' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
              <Icon className="w-5 h-5 text-white shrink-0" />
              <span className="text-sm text-white/90">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
