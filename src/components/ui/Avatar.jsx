import { cn } from '../../utils/classNames'

const palette = ['bg-primary-100 text-primary-700', 'bg-amber-100 text-amber-700', 'bg-emerald-100 text-emerald-700', 'bg-rose-100 text-rose-700', 'bg-cyan-100 text-cyan-700']

function hashColor(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash)
  return palette[Math.abs(hash) % palette.length]
}

export default function Avatar({ name = '', initials, size = 'md', className }) {
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-base' }
  const text = initials || name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div className={cn('rounded-full flex items-center justify-center font-semibold shrink-0', sizes[size], hashColor(name || text), className)}>
      {text}
    </div>
  )
}
