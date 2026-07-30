import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Input from '../ui/Input'
import Select from '../ui/Select'
import DatePicker from '../ui/DatePicker'
import Textarea from '../ui/Textarea'
import { stagiairesService } from '../../services/stagiairesService'

export default function MeetingForm({ onSubmit }) {
  const { register, handleSubmit } = useForm()
  const [participants, setParticipants] = useState([])

  useEffect(() => {
    const loadParticipants = async () => {
      try {
        const res = await stagiairesService.getAll()
        const stagiaires = res.data.data || []
        setParticipants(stagiaires.map((s) => `${s.user.firstName} ${s.user.lastName}`))
      } catch (err) {
        setParticipants([])
      }
    }

    loadParticipants()
  }, [])

  return (
    <form id="meeting-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Titre de la réunion" placeholder="Ex. Point hebdo — Frontend" {...register('titre')} />
      <div className="grid grid-cols-2 gap-4">
        <DatePicker label="Date" {...register('date')} />
        <Select label="Participant" placeholder="Sélectionner" options={participants} {...register('avec')} />
      </div>
      <Textarea label="Ordre du jour" placeholder="Points à aborder…" {...register('ordreDuJour')} />
    </form>
  )
}
