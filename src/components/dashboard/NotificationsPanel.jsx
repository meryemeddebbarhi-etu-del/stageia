import { useEffect, useState } from 'react'
import NotificationCard from '../cards/NotificationCard'
import { notificationService } from '../../services/notificationService'

export default function NotificationsPanel({ limit = 3 }) {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadNotifications = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await notificationService.getAll({ limit })
        setNotifications(res.data.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || 'Impossible de charger les notifications.')
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [limit])

  return (
    <div className="space-y-3">
      <h3 className="font-display font-semibold text-ink dark:text-white">Notifications</h3>
      {loading && <p className="text-sm text-slate-500">Chargement…</p>}
      {error && <p className="text-sm text-rose-500">{error}</p>}
      {!loading && !error && notifications.map((n) => <NotificationCard key={n.id} notification={n} />)}
      {!loading && !error && notifications.length === 0 && <p className="text-sm text-slate-500">Aucune notification récente.</p>}
    </div>
  )
}
