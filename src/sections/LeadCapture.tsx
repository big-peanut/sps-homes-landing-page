import { useEffect, useRef } from 'react'
import { FadeUp, RevealText } from '../components/RevealText'
import { LeadForm } from '../components/LeadForm'

export function LeadCapture() {
  const sectionRef = useRef<HTMLElement>(null)

  // preload="none" defers fetching, so start the fetch ourselves once the
  // section is getting close, instead of waiting for it to be on screen.
  useEffect(() => {
    const section = sectionRef.current
    const video = section?.querySelector('video')
    if (!section || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.preload = 'auto'
          video.load()
          observer.disconnect()
        }
      },
      { rootMargin: '800px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory-50 py-28 text-ink-950 lg:py-40 dark:bg-ink-950 dark:text-ivory-50"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        src="https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-2.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        onCanPlay={(e) => e.currentTarget.play().catch(() => {})}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ivory-50 via-ivory-50/85 to-ivory-50 dark:from-ink-950 dark:via-ink-950/85 dark:to-ink-950" />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-12">
        <div>
          <p className="text-xs tracking-[0.35em] text-gold-600 uppercase dark:text-gold-400">
            Private Consultation
          </p>
          <h2 className="font-display mt-6 text-4xl leading-tight font-light text-balance sm:text-5xl">
            <RevealText>Begin your address</RevealText>
            <RevealText delay={0.1}>
              <span className="text-gold-600 italic dark:text-gold-400">of distinction.</span>
            </RevealText>
          </h2>
          <FadeUp delay={0.2} className="mt-8 max-w-md text-sm leading-relaxed text-ink-400 dark:text-ink-200">
            Share a few details and a dedicated SPS advisor will curate a
            private walkthrough — in person or virtually — around your
            preferences, timeline and city of choice.
          </FadeUp>

          <FadeUp delay={0.3} className="mt-12 space-y-4 text-sm text-ink-400 dark:text-ink-200">
            <p className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold-500" /> +91-9658669200
            </p>
            <p className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold-500" /> sandeepsundarlenka22@gmail.com
            </p>
            <p className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold-500" /> Mon–Sat, 10am – 7pm
              IST
            </p>
          </FadeUp>
        </div>

        <FadeUp
          delay={0.15}
          className="rounded-2xl border border-ink-950/10 bg-ivory-100/70 p-8 backdrop-blur-sm sm:p-10 dark:border-ivory-50/10 dark:bg-ink-900/60"
        >
          <LeadForm compact />
        </FadeUp>
      </div>
    </section>
  )
}
