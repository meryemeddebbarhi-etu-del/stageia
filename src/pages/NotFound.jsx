import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-slate-50 dark:bg-slate-950">
      <p className="text-6xl font-display font-bold text-primary-600">404</p>
      <h2 className="text-xl font-display font-semibold text-ink dark:text-white mt-3">Page introuvable</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">La page que vous cherchez n'existe pas ou a été déplacée.</p>
      <Link to="/dashboard" className="mt-6"><Button icon={Home}>Retour au tableau de bord</Button></Link>
    </div>
  )
}
