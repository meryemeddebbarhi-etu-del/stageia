export function formatDate(dateStr, options) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', options || { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatDateTime(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}

export function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "à l'instant"
  if (mins < 60) return `il y a ${mins} min`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `il y a ${hours} h`
  const days = Math.floor(hours / 24)
  if (days < 7) return `il y a ${days} j`
  return formatDate(dateStr)
}
