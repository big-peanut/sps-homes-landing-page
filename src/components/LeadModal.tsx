import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { useLeadModal } from '../lib/lead-modal'
import { LeadForm } from './LeadForm'

export function LeadModal() {
  const { isOpen, interest, close } = useLeadModal()

  useEffect(() => {
    if (!isOpen) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = original
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto bg-ink-950/70 p-4 py-10 backdrop-blur-md sm:p-6"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-gold-500/20 bg-ivory-50 p-8 shadow-2xl sm:p-12 dark:bg-ink-900"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              data-cursor="hover"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 text-ink-900 transition-colors hover:border-gold-500/60 hover:text-gold-600 dark:border-ivory-50/15 dark:text-ivory-50"
            >
              <X size={16} />
            </button>
            <p className="text-xs tracking-[0.3em] text-gold-600 uppercase dark:text-gold-400">
              Private Consultation
            </p>
            <h3 className="mt-3 font-display text-3xl text-ink-950 sm:text-4xl dark:text-ivory-50">
              Begin Your Address of Distinction
            </h3>
            <div className="mt-8">
              <LeadForm interest={interest} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
