import { Routes, Route, Navigate } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import ProtectedRoute from './ProtectedRoute'

import Login from '../pages/auth/Login'
import Dashboard from '../pages/Dashboard'
import Reunions from '../pages/Reunions'
import Rapports from '../pages/Rapports'
import Evaluations from '../pages/Evaluations'
import Git from '../pages/Git'
import NotFound from '../pages/NotFound'

import Stagiaires from '../pages/admin/Stagiaires'
import Encadrants from '../pages/admin/Encadrants'
import Cohortes from '../pages/admin/Cohortes'
import Soutenances from '../pages/admin/Soutenances'
import NotificationsPage from '../pages/admin/Notifications'
import Parametres from '../pages/admin/Parametres'

import MesStagiaires from '../pages/encadrant/MesStagiaires'
import AIAssistant from '../pages/encadrant/AIAssistant'

import MesTaches from '../pages/stagiaire/MesTaches'
import Jalons from '../pages/stagiaire/Jalons'
import Livrables from '../pages/stagiaire/Livrables'
import MonProfil from '../pages/stagiaire/MonProfil'

import { ROLES } from '../utils/constants'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reunions" element={<Reunions />} />
          <Route path="/rapports" element={<Rapports />} />
          <Route path="/evaluations" element={<Evaluations />} />
          <Route path="/git" element={<Git />} />
          <Route path="/profil" element={<MonProfil />} />
          <Route path="/parametres" element={<Parametres />} />

          <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="/stagiaires" element={<Stagiaires />} />
            <Route path="/encadrants" element={<Encadrants />} />
            <Route path="/cohortes" element={<Cohortes />} />
            <Route path="/soutenances" element={<Soutenances />} />
            <Route path="/notifications" element={<NotificationsPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={[ROLES.ENCADRANT]} />}>
            <Route path="/mes-stagiaires" element={<MesStagiaires />} />
            <Route path="/assistant-ia" element={<AIAssistant />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={[ROLES.STAGIAIRE]} />}>
            <Route path="/mes-taches" element={<MesTaches />} />
            <Route path="/jalons" element={<Jalons />} />
            <Route path="/livrables" element={<Livrables />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
