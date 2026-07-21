import { Sparkles } from 'lucide-react'
import { cn } from '../../utils/classNames'

// Élément signature de StageIA : un badge à anneau pulsant, utilisé
// partout où du contenu est généré ou analysé par l'IA.
export default function AIPulse({ size = 'md', className }) {
  const sizes = { sm: 'w-6 h-6', md: 'w-8 h-8', lg: 'w-10 h-10' }
  const iconSizes = { sm: 'w-3 h-3', md: 'w-3.5 h-3.5', lg: 'w-4 h-4' }
  return (
    <span className={cn('relative inline-flex items-center justify-center', sizes[size], className)}>
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 to-accent-teal animate-pulseRing" />
      <span className="relative flex items-center justify-center w-full h-full rounded-full bg-gradient-to-br from-primary-600 to-accent-teal text-white">
        <Sparkles className={iconSizes[size]} />
      </span>
    </span>
  )
}
