import PageHeader from '../../components/common/PageHeader'
import ProgressCard from '../../components/cards/ProgressCard'
import { JALONS } from '../../data/jalons'

export default function Jalons() {
  return (
    <div>
      <PageHeader title="Jalons" description="Suivi de la comparaison prévu vs réalisé pour chaque jalon du stage." />
      <div className="relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />
        <div className="space-y-4">
          {JALONS.map((j) => (
            <div key={j.id} className="sm:pl-10 relative">
              <span className="hidden sm:block absolute left-2.5 top-5 w-3 h-3 rounded-full bg-primary-600 ring-4 ring-white dark:ring-slate-950" />
              <ProgressCard jalon={j} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
