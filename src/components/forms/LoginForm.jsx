import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'

export default function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    setLoading(true)
    setErrorMessage('')
    try {
      await login(data.email, data.password)
      navigate('/dashboard')
    } catch (err) {
      setErrorMessage(err.message || 'Impossible de se connecter. Vérifiez vos identifiants.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <h2 className="text-2xl font-display font-bold text-ink dark:text-white">Bon retour 👋</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Connectez-vous à votre espace StageIA.</p>
      </div>

      <Input
        label="Adresse e-mail"
        type="email"
        icon={Mail}
        placeholder="prenom.nom@iaai-academy.ma"
        {...register('email', { required: 'L\'e-mail est requis' })}
        error={errors.email?.message}
      />
      <Input
        label="Mot de passe"
        type="password"
        icon={Lock}
        placeholder="••••••••"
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

      {errorMessage && <p className="text-sm text-rose-500">{errorMessage}</p>}

      <Button type="submit" className="w-full" loading={loading}>Se connecter</Button>
    </form>
  )
}
