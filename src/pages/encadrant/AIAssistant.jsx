import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, FileText, ShieldAlert, Sparkles } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import AIPulse from '../../components/common/AIPulse'
import RiskAlertCard from '../../components/dashboard/RiskAlertCard'
import Button from '../../components/ui/Button'

const SUGGESTED = [
  "Résume l'avancement de mes stagiaires cette semaine",
  'Quels stagiaires sont à risque et pourquoi ?',
  'Rédige un compte-rendu pour la réunion de Nour Chafik',
  "Compare l'activité Git de mes 4 stagiaires",
]

const INITIAL_MESSAGES = [
  { from: 'ai', text: "Bonjour Yassine 👋 Je peux résumer l'avancement de vos stagiaires, détecter les risques et rédiger vos comptes-rendus à partir des commits et rapports. Que souhaitez-vous savoir ?" },
]

export default function AIAssistant() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')

  const send = (text) => {
    const content = text ?? input
    if (!content.trim()) return
    setMessages((m) => [...m, { from: 'user', text: content }])
    setInput('')
    setTimeout(() => {
      setMessages((m) => [...m, {
        from: 'ai',
        text: "D'après les 12 derniers commits et les 2 derniers rapports analysés : Nour Chafik et Salma Nejjar progressent bien au-delà du rythme attendu. Adam Berrada n'a pas commité depuis 3 jours — je recommande un point de suivi rapide.",
        sources: ['Commits GitHub (7 j)', 'Rapports hebdomadaires'],
      }])
    }, 700)
  }

  return (
    <div>
      <PageHeader title="Assistant IA" description="Résumés, détection de risques et rédaction automatique, basés sur Git et les rapports." />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 card p-0 flex flex-col h-[600px]">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <AIPulse size="sm" />
            <div>
              <p className="font-display font-semibold text-sm text-ink dark:text-white">Assistant StageIA</p>
              <p className="text-xs text-slate-400">Sources citées · anti-hallucination</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-thin p-5 space-y-4">
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${m.from === 'user' ? 'bg-primary-600 text-white rounded-br-sm' : 'bg-slate-100 dark:bg-slate-800 text-ink dark:text-slate-100 rounded-bl-sm'}`}>
                  <p>{m.text}</p>
                  {m.sources && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {m.sources.map((s) => <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-white/70 dark:bg-slate-900/60 text-slate-500">{s}</span>)}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap gap-2 mb-3">
              {SUGGESTED.map((s) => (
                <button key={s} onClick={() => send(s)} className="text-xs px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 hover:border-primary-300 hover:text-primary-600 transition-colors">
                  {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Posez une question sur vos stagiaires…"
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
              />
              <Button icon={Send} onClick={() => send()} />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              <h4 className="font-display font-semibold text-sm text-ink dark:text-white">Analyse de risque</h4>
            </div>
            <div className="space-y-2.5">
              <RiskAlertCard name="Adam Berrada" reason="Aucun commit depuis 3 jours · avancement 41%" />
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-primary-500" />
              <h4 className="font-display font-semibold text-sm text-ink dark:text-white">Rapport automatique</h4>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Générer un rapport de synthèse pour tous vos stagiaires, prêt à exporter.</p>
            <Button variant="secondary" size="sm" icon={Sparkles} className="w-full">Générer le rapport</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
