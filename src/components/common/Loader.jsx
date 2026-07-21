import { Loader2 } from 'lucide-react'

export default function Loader({ label = 'Chargement…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400">
      <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
