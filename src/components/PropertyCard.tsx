import { motion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Property } from '../lib/data'

interface PropertyCardProps {
  property: Property
  index: number
  onOpen: (property: Property) => void
}

export function PropertyCard({ property, index, onOpen }: PropertyCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLButtonElement>(null)

  function handleLoadedMetadata() {
    const v = videoRef.current
    if (v) v.currentTime = 0.5
  }

  function handleEnter() {
    videoRef.current?.play().catch(() => {})
  }

  function handleLeave() {
    const v = videoRef.current
    if (!v) return
    v.pause()
  }

  // preload="metadata" only fetches the poster frame; start fetching the
  // full video shortly before the card is on screen so it's buffered by
  // the time it's visible instead of stalling on hover/scroll-in.
  useEffect(() => {
    const el = containerRef.current
    const video = videoRef.current
    if (!el || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = 'auto'
          video.load()
          observer.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Hover events never fire on touch devices, so play the video whenever
  // it scrolls into view on mobile/touch instead of waiting for a hover.
  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (!isTouch) return

    const el = containerRef.current
    const video = videoRef.current
    if (!el || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.button
      ref={containerRef}
      type="button"
      data-cursor="hover"
      onClick={() => onOpen(property)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink-900 text-left"
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover opacity-80 transition-[transform,opacity] duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
        src={property.video}
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-ink-950/40" />

      <span className="absolute top-5 left-5 rounded-full border border-ivory-50/25 bg-ink-950/40 px-3 py-1 text-[10px] tracking-[0.2em] text-ivory-100 uppercase backdrop-blur-sm">
        {property.status}
      </span>

      <span className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-ivory-50/25 bg-ink-950/40 text-ivory-50 backdrop-blur-sm transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight size={16} />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-gold-300 uppercase">
          <MapPin size={12} /> {property.locality}, {property.city}
        </p>
        <h3 className="font-display mt-2 text-2xl text-ivory-50">
          {property.name}
        </h3>
        <p className="mt-1 text-xs text-ivory-200">{property.configuration}</p>
      </div>
    </motion.button>
  )
}
