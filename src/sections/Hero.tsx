import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import { COMPANY, PROPERTIES } from '../lib/data'
import { markHeroVideoReady } from '../lib/hero-video-ready'
import { useLeadModal } from '../lib/lead-modal'
import { MagneticButton } from '../components/MagneticButton'
import { RevealText } from '../components/RevealText'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { open } = useLeadModal()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.85, 1])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[100svh] w-full overflow-hidden bg-ink-950"
    >
      <motion.div
        style={{ scale: videoScale, y: videoY }}
        className="absolute inset-0"
      >
        <video
          className="h-full w-full object-cover"
          src="https://sany-personal-22.s3.ap-south-1.amazonaws.com/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={markHeroVideoReady}
          onError={markHeroVideoReady}
        />
      </motion.div>

      <div className="absolute inset-0 bg-ink-950/15" />
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-ink-950/55 via-ink-950/10 to-ink-950/75"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,rgba(11,10,8,0.5)_0%,rgba(11,10,8,0.05)_75%)]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-ivory-50"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="mb-6 text-xs tracking-[0.4em] text-gold-300 uppercase [text-shadow:0_2px_12px_rgba(0,0,0,0.7)]"
        >
          {COMPANY.name}
        </motion.p>

        <h1 className="font-display max-w-4xl text-5xl leading-[1.05] font-light tracking-tight text-balance [text-shadow:0_4px_30px_rgba(0,0,0,0.55)] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          <RevealText delay={0.55}>Where Legacy</RevealText>
          <RevealText delay={0.7}>
            <span className="text-gold-400 italic">Finds Address</span>
          </RevealText>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="mt-8 max-w-xl text-sm leading-relaxed text-ivory-100 [text-shadow:0_2px_16px_rgba(0,0,0,0.65)] sm:text-base"
        >
          Three decades of building rare, enduring homes across India&apos;s
          most storied addresses — crafted for those who define what comes
          next.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton
            onClick={() => open('General Enquiry')}
            className="shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          >
            Enquire Now
          </MagneticButton>
          <MagneticButton
            variant="outline"
            className="!border-ivory-50/70 bg-ink-950/20 text-ivory-50 backdrop-blur-sm hover:bg-ink-950/35"
            onClick={() =>
              document
                .querySelector('#presence')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Explore Our Presence
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-ivory-200"
      >
        <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-ivory-50/10 bg-ink-950/60 py-3 backdrop-blur-sm">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...PROPERTIES, ...PROPERTIES].map((p, i) => (
            <span
              key={`${p.id}-${i}`}
              className="flex items-center gap-3 text-xs tracking-[0.25em] text-ivory-200 uppercase"
            >
              {p.name}
              <span className="text-gold-500">— {p.city}</span>
              <span className="mx-2 text-gold-500/40">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
