import { AnimatePresence, motion } from 'motion/react'
import { MapPin, X } from 'lucide-react'
import { useEffect } from 'react'
import type { Property } from '../lib/data'
import { useLeadModal } from '../lib/lead-modal'
import { MagneticButton } from './MagneticButton'

interface PropertyLightboxProps {
  property: Property | null
  onClose: () => void
}

export function PropertyLightbox({ property, onClose }: PropertyLightboxProps) {
  const { open } = useLeadModal()

  useEffect(() => {
    if (!property) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = original
      window.removeEventListener('keydown', onKey)
    }
  }, [property, onClose])

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto bg-ink-950/90 p-4 py-10 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl gap-0 overflow-hidden rounded-2xl bg-ink-900 shadow-2xl lg:grid-cols-5"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              data-cursor="hover"
              className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ivory-50/25 bg-ink-950/50 text-ivory-50 backdrop-blur-sm"
            >
              <X size={16} />
            </button>

            <div className="aspect-video bg-ink-950 lg:col-span-3 lg:aspect-auto">
              <video
                className="h-full w-full object-cover"
                src={property.video}
                autoPlay
                muted
                loop
                playsInline
                controls
              />
            </div>

            <div className="flex flex-col justify-center p-8 lg:col-span-2 lg:p-10">
              <p className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-gold-400 uppercase">
                <MapPin size={12} /> {property.locality}, {property.city}
              </p>
              <h3 className="font-display mt-3 text-3xl text-ivory-50">
                {property.name}
              </h3>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between border-b border-ivory-50/10 pb-3">
                  <dt className="text-ink-200">Type</dt>
                  <dd className="text-ivory-100">{property.type}</dd>
                </div>
                <div className="flex justify-between border-b border-ivory-50/10 pb-3">
                  <dt className="text-ink-200">Configuration</dt>
                  <dd className="text-ivory-100">{property.configuration}</dd>
                </div>
                <div className="flex justify-between border-b border-ivory-50/10 pb-3">
                  <dt className="text-ink-200">Status</dt>
                  <dd className="text-ivory-100">{property.status}</dd>
                </div>
              </dl>
              <MagneticButton
                className="mt-8"
                onClick={() => {
                  onClose()
                  open(property.name)
                }}
              >
                Enquire About This Address
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
