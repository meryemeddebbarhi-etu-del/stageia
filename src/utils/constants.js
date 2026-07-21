import {
  LayoutDashboard, Users, GraduationCap, Layers, CalendarDays, FileText,
  ClipboardCheck, Presentation, GitBranch, Bell, Settings, ListTodo,
  Milestone, FolderOpen, UserCircle, Sparkles,
} from 'lucide-react'

export const ROLES = {
  ADMIN: 'admin',
  ENCADRANT: 'encadrant',
  STAGIAIRE: 'stagiaire',
}

export const ROLE_LABELS = {
  admin: 'Administrateur',
  encadrant: 'Encadrant',
  stagiaire: 'Stagiaire',
}

export const NAV_ITEMS = {
  admin: [
    { label: 'Tableau de bord', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Stagiaires', to: '/stagiaires', icon: GraduationCap },
    { label: 'Encadrants', to: '/encadrants', icon: Users },
    { label: 'Cohortes', to: '/cohortes', icon: Layers },
    { label: 'Réunions', to: '/reunions', icon: CalendarDays },
    { label: 'Rapports', to: '/rapports', icon: FileText },
    { label: 'Évaluations', to: '/evaluations', icon: ClipboardCheck },
    { label: 'Soutenances', to: '/soutenances', icon: Presentation },
    { label: 'Git Monitoring', to: '/git', icon: GitBranch },
    { label: 'Notifications', to: '/notifications', icon: Bell },
    { label: 'Paramètres', to: '/parametres', icon: Settings },
  ],
  encadrant: [
    { label: 'Tableau de bord', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Mes stagiaires', to: '/mes-stagiaires', icon: GraduationCap },
    { label: 'Réunions', to: '/reunions', icon: CalendarDays },
    { label: 'Rapports', to: '/rapports', icon: FileText },
    { label: 'Évaluations', to: '/evaluations', icon: ClipboardCheck },
    { label: 'Git', to: '/git', icon: GitBranch },
    { label: 'Assistant IA', to: '/assistant-ia', icon: Sparkles },
  ],
  stagiaire: [
    { label: 'Tableau de bord', to: '/dashboard', icon: LayoutDashboard },
    { label: 'Mes tâches', to: '/mes-taches', icon: ListTodo },
    { label: 'Jalons', to: '/jalons', icon: Milestone },
    { label: 'Rapports', to: '/rapports', icon: FileText },
    { label: 'Livrables', to: '/livrables', icon: FolderOpen },
    { label: 'Git', to: '/git', icon: GitBranch },
    { label: 'Réunions', to: '/reunions', icon: CalendarDays },
    { label: 'Mon profil', to: '/profil', icon: UserCircle },
  ],
}

export const STATUS_STYLES = {
  'À faire': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  'En cours': 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
  'Terminé': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  'Bloqué': 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
  'En retard': 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  'Validé': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  'En attente': 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  'Refusé': 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
  'Planifiée': 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
  'Vert': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  'Orange': 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  'Rouge': 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
}

export const RISK_STYLES = {
  Vert: { dot: 'bg-emerald-500', label: 'Sur la bonne voie' },
  Orange: { dot: 'bg-amber-500', label: 'À surveiller' },
  Rouge: { dot: 'bg-rose-500', label: 'À risque' },
}
