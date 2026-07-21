import { NOTIFICATIONS } from '../../data/notifications'
import NotificationCard from '../cards/NotificationCard'

export default function NotificationsPanel({ limit = 3 }) {
  return (
    <div className="space-y-3">
      <h3 className="font-display font-semibold text-ink dark:text-white">Notifications</h3>
      {NOTIFICATIONS.slice(0, limit).map((n) => <NotificationCard key={n.id} notification={n} />)}
    </div>
  )
}
