import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/ui/Button'
import EmptyState from '../../components/common/EmptyState'
import { Plus, Presentation } from 'lucide-react'

export default function Soutenances() {
  return (
    <div>
      <PageHeader
        title="Soutenances"
        description="Organisation, convocation et suivi des soutenances de stage."
        action={<Button icon={Plus}>Programmer une soutenance</Button>}
      />
      <EmptyState icon={Presentation} title="Aucune soutenance" description="Aucune soutenance programmée pour le moment." />
    </div>
  )
}
