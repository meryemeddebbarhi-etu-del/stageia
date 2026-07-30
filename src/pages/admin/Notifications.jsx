import { useEffect, useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import NotificationCard from '../../components/cards/NotificationCard'
import Button from '../../components/ui/Button'
import { notificationService } from '../../services/notificationService'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadNotifications = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await notificationService.getAll({ limit: 50 })
        setNotifications(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les notifications.')
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [])

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Historique complet des alertes et événements de la plateforme."
        action={<Button variant="outline">Tout marquer comme lu</Button>}
      />
      {error ? (
        <p className="text-sm text-rose-500">{error}</p>
      ) : (
        <div className="space-y-3 max-w-2xl">
          {notifications.map((n) => <NotificationCard key={n.id} notification={n} />)}
          {!loading && notifications.length === 0 && <p className="text-sm text-slate-500">Aucune notification pour le moment.</p>}
        </div>
      )}
    </div>
  )
}
