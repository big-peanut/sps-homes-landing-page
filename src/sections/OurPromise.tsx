import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { FadeUp, RevealText } from '../components/RevealText'
import { PROMISE_PILLARS } from '../lib/data'

gsap.registerPlugin(ScrollTrigger)

export function OurPromise() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoWrapRef = useRef<HTMLDivElement>(null)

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

  useEffect(() => {
    const section = sectionRef.current
    const videoWrap = videoWrapRef.current
    if (!section || !videoWrap) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        videoWrap,
        { clipPath: 'inset(12% round 1.5rem)', scale: 0.92 },
        {
          clipPath: 'inset(0% round 0rem)',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          },
        },
      )

      gsap.to(videoWrap.querySelector('video'), {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="promise"
      ref={sectionRef}
      className="relative bg-ivory-50 py-28 text-ink-950 lg:py-40 dark:bg-ink-950 dark:text-ivory-50"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-16 flex flex-col gap-6 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs tracking-[0.35em] text-gold-600 uppercase dark:text-gold-400">
              Our Promise
            </p>
            <h2 className="font-display mt-4 max-w-2xl text-4xl leading-tight font-light text-balance sm:text-5xl lg:text-6xl">
              <RevealText>A commitment that outlasts</RevealText>
              <RevealText delay={0.1}>
                <span className="text-gold-500 italic">every handover.</span>
              </RevealText>
            </h2>
          </div>
          <FadeUp className="max-w-sm text-sm leading-relaxed text-ink-400 lg:text-right dark:text-ink-200">
            We do not build to sell. We build to be remembered — in the way a
            door closes, the way light enters a room, the way a promise is
            kept, quarter after quarter, decade after decade.
          </FadeUp>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          <div
            ref={videoWrapRef}
            className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-ink-900 lg:sticky lg:top-28 lg:aspect-auto lg:h-[32rem]"
            style={{ clipPath: 'inset(12% round 1.5rem)' }}
          >
            <video
              className="h-full w-full scale-110 object-cover"
              src="https://sany-personal-22.s3.ap-south-1.amazonaws.com/property-6.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              onCanPlay={(e) => e.currentTarget.play().catch(() => {})}
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            {PROMISE_PILLARS.map((pillar, i) => (
              <FadeUp key={pillar.title} delay={i * 0.1}>
                <span className="font-display text-gold-500/70 text-2xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display mt-4 text-xl">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400 dark:text-ink-200">
                  {pillar.copy}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
