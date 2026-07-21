import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import Tabs from '../../components/ui/Tabs'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import ToggleSwitch from '../../components/ui/ToggleSwitch'
import Button from '../../components/ui/Button'
import { useTheme } from '../../hooks/useTheme'

export default function Parametres() {
  const [tab, setTab] = useState('general')
  const { dark, toggleDark } = useTheme()
  const [notifs, setNotifs] = useState({ email: true, inapp: true, git: false })

  return (
    <div>
      <PageHeader title="Paramètres" description="Configuration générale de la plateforme StageIA." />
      <Tabs
        tabs={[
          { label: 'Général', value: 'general' },
          { label: 'Notifications', value: 'notifications' },
          { label: 'Sécurité', value: 'securite' },
          { label: 'Intégrations', value: 'integrations' },
        ]}
        active={tab} onChange={setTab}
      />

      <div className="mt-6 max-w-2xl space-y-6">
        {tab === 'general' && (
          <div className="card p-6 space-y-4">
            <Input label="Nom de l'organisme" defaultValue="IAAI Academy" />
            <div className="grid grid-cols-2 gap-4">
              <Select label="Langue par défaut" options={['Français', 'العربية']} defaultValue="Français" />
              <Select label="Fuseau horaire" options={['Africa/Casablanca (GMT+1)']} defaultValue="Africa/Casablanca (GMT+1)" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-sm font-medium text-ink dark:text-white">Mode sombre</p>
                <p className="text-xs text-slate-400">Basculer l'apparence de l'interface</p>
              </div>
              <ToggleSwitch checked={dark} onChange={toggleDark} />
            </div>
          </div>
        )}

        {tab === 'notifications' && (
          <div className="card p-6 space-y-4">
            {[
              { key: 'email', label: 'Notifications par e-mail' },
              { key: 'inapp', label: 'Notifications in-app' },
              { key: 'git', label: 'Alerte à chaque nouveau commit' },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between">
                <p className="text-sm text-ink dark:text-slate-200">{n.label}</p>
                <ToggleSwitch checked={notifs[n.key]} onChange={(v) => setNotifs((p) => ({ ...p, [n.key]: v }))} />
              </div>
            ))}
          </div>
        )}

        {tab === 'securite' && (
          <div className="card p-6 space-y-4">
            <Input label="Mot de passe actuel" type="password" placeholder="••••••••" />
            <Input label="Nouveau mot de passe" type="password" placeholder="••••••••" />
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-sm font-medium text-ink dark:text-white">Authentification à deux facteurs</p>
                <p className="text-xs text-slate-400">Conforme à la loi 09-08 (CNDP)</p>
              </div>
              <ToggleSwitch checked={true} onChange={() => {}} />
            </div>
          </div>
        )}

        {tab === 'integrations' && (
          <div className="card p-6 space-y-4">
            <Input label="Token API GitHub (lecture seule)" placeholder="ghp_xxxxxxxxxxxxxxxx" />
            <Input label="Token API GitLab (lecture seule)" placeholder="glpat-xxxxxxxxxxxxxxxx" />
            <Input label="Fournisseur LLM / RAG" placeholder="Configuré via variables d'environnement back-end" disabled />
          </div>
        )}

        <div className="flex justify-end"><Button>Enregistrer les modifications</Button></div>
      </div>
    </div>
  )
}
