import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Sidebar from './Sidebar'

export default function MobileDrawer({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }}
            transition={{ type: 'tween', duration: 0.22 }}
            className="absolute left-0 top-0 h-full shadow-2xl"
          >
            <div className="relative h-full">
              <button onClick={onClose} className="absolute -right-11 top-4 p-2 rounded-lg bg-white/10 text-white">
                <X className="w-5 h-5" />
              </button>
              <Sidebar mobile onNavigate={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
