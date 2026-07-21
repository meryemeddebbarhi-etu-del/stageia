import { useForm } from 'react-hook-form'
import PageHeader from '../../components/common/PageHeader'
import Avatar from '../../components/ui/Avatar'
import Input from '../../components/ui/Input'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { Camera } from 'lucide-react'

export default function MonProfil() {
  const { user } = useAuth()
  const { register, handleSubmit } = useForm()

  return (
    <div>
      <PageHeader title="Mon profil" description="Vos informations personnelles et de stage." />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 flex flex-col items-center text-center">
          <div className="relative">
            <Avatar name={user?.name} size="lg" className="w-24 h-24 text-2xl" />
            <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-soft">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <p className="font-display font-semibold text-ink dark:text-white mt-4">{user?.name}</p>
          <p className="text-sm text-slate-400">{user?.title}</p>
          <div className="w-full mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 text-left space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Encadrant</span><span className="text-ink dark:text-slate-200">Yassine El Amrani</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Cohorte</span><span className="text-ink dark:text-slate-200">Été 2026</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Début du stage</span><span className="text-ink dark:text-slate-200">01 juil. 2026</span></div>
          </div>
        </div>

        <form onSubmit={handleSubmit(() => {})} className="lg:col-span-2 card p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Nom complet" defaultValue={user?.name} {...register('name')} />
            <Input label="E-mail" type="email" defaultValue={user?.email} {...register('email')} />
          </div>
          <Input label="Sujet de stage" defaultValue="Plateforme StageIA — Frontend React" {...register('sujet')} />
          <Textarea label="À propos de moi" rows={4} placeholder="Quelques mots sur vous…" {...register('bio')} />
          <div className="flex justify-end"><Button type="submit">Enregistrer</Button></div>
        </form>
      </div>
    </div>
  )
}
