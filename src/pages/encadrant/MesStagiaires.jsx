import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import StudentCard from '../../components/cards/StudentCard'
import Modal from '../../components/ui/Modal'
import ProgressBar from '../../components/ui/ProgressBar'
import Avatar from '../../components/ui/Avatar'
import { STAGIAIRES } from '../../data/stagiaires'

export default function MesStagiaires() {
  const [selected, setSelected] = useState(null)
  const mine = STAGIAIRES.filter((s) => s.encadrant === 'Yassine El Amrani')

  return (
    <div>
      <PageHeader title="Mes stagiaires" description="Les stagiaires que vous encadrez actuellement." />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {mine.map((s) => <StudentCard key={s.id} student={s} onClick={() => setSelected(s)} />)}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Fiche stagiaire">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar name={selected.nom} size="lg" />
              <div>
                <p className="font-display font-semibold text-ink dark:text-white">{selected.nom}</p>
                <p className="text-sm text-slate-400">{selected.email}</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">{selected.sujet}</p>
            <ProgressBar value={selected.avancement} showLabel />
          </div>
        )}
      </Modal>
    </div>
  )
}
