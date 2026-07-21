import PageHeader from '../../components/common/PageHeader'
import NotificationCard from '../../components/cards/NotificationCard'
import Button from '../../components/ui/Button'
import { NOTIFICATIONS } from '../../data/notifications'
import { CheckCheck } from 'lucide-react'

export default function NotificationsPage() {
  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Historique complet des alertes et événements de la plateforme."
        action={<Button variant="outline" icon={CheckCheck}>Tout marquer comme lu</Button>}
      />
      <div className="space-y-3 max-w-2xl">
        {NOTIFICATIONS.map((n) => <NotificationCard key={n.id} notification={n} />)}
      </div>
    </div>
  )
}
