import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { ROLES } from '../../utils/constants'

export default function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [role, setRole] = useState(ROLES.STAGIAIRE)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = () => {
    setLoading(true)
    // Authentification simulée — aucun appel réseau réel.
    setTimeout(() => {
      login(role)
      setLoading(false)
      navigate('/dashboard')
    }, 600)
  }

  const roleOptions = [
    { value: ROLES.STAGIAIRE, label: 'Stagiaire' },
    { value: ROLES.ENCADRANT, label: 'Encadrant' },
    { value: ROLES.ADMIN, label: 'Admin' },
  ]

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <h2 className="text-2xl font-display font-bold text-ink dark:text-white">Bon retour 👋</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Connectez-vous à votre espace StageIA.</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {roleOptions.map((opt) => (
          <button
            type="button"
            key={opt.value}
            onClick={() => setRole(opt.value)}
            className={`rounded-xl border py-2.5 text-sm font-medium transition-colors ${
              role === opt.value
                ? 'border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                : 'border-slate-200 text-slate-500 hover:border-slate-300 dark:border-slate-700 dark:text-slate-400'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <Input
        label="Adresse e-mail"
        type="email"
        icon={Mail}
        placeholder="prenom.nom@iaai-academy.ma"
        defaultValue={role === ROLES.ADMIN ? 'sara.bennani@iaai-academy.ma' : role === ROLES.ENCADRANT ? 'yassine.elamrani@iaai-academy.ma' : 'nour.chafik@iaai-academy.ma'}
        {...register('email', { required: 'L\'e-mail est requis' })}
        error={errors.email?.message}
      />
      <Input
        label="Mot de passe"
        type="password"
        icon={Lock}
        placeholder="••••••••"
        defaultValue="demo1234"
        {...register('password', { required: 'Le mot de passe est requis' })}
        error={errors.password?.message}
      />

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <input type="checkbox" className="rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
          Se souvenir de moi
        </label>
        <a href="#" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">Mot de passe oublié ?</a>
      </div>

      <Button type="submit" className="w-full" loading={loading}>Se connecter</Button>
      <p className="text-xs text-center text-slate-400">Démo — aucune authentification réelle. Choisissez un rôle pour explorer.</p>
    </form>
  )
}
