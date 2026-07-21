import { useForm } from 'react-hook-form'
import Input from '../ui/Input'
import Select from '../ui/Select'
import DatePicker from '../ui/DatePicker'
import Textarea from '../ui/Textarea'
import { STAGIAIRES } from '../../data/stagiaires'

export default function MeetingForm({ onSubmit }) {
  const { register, handleSubmit } = useForm()
  return (
    <form id="meeting-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Titre de la réunion" placeholder="Ex. Point hebdo — Frontend" {...register('titre')} />
      <div className="grid grid-cols-2 gap-4">
        <DatePicker label="Date" {...register('date')} />
        <Select label="Participant" placeholder="Sélectionner" options={STAGIAIRES.map((s) => s.nom)} {...register('avec')} />
      </div>
      <Textarea label="Ordre du jour" placeholder="Points à aborder…" {...register('ordreDuJour')} />
    </form>
  )
}
