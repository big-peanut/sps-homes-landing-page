import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { CountUp } from '../components/CountUp'
import { FadeUp, RevealText } from '../components/RevealText'
import { PURPOSE_STATS } from '../lib/data'

export function OurPurpose() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const blobY = useTransform(scrollYProgress, [0, 1], ['-10%', '20%'])
  const blobX = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  return (
    <section
      id="purpose"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory-50 py-28 text-ink-950 lg:py-40 dark:bg-ink-950 dark:text-ivory-50"
    >
      <motion.div
        style={{ y: blobY, x: blobX }}
        className="pointer-events-none absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-gold-600/20 blur-[120px]"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ['10%', '-15%']) }}
        className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-gold-400/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-12 lg:px-12">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs tracking-[0.35em] text-gold-600 uppercase dark:text-gold-400">
            Our Purpose
          </p>
          <h2 className="font-display mt-6 text-4xl leading-tight font-light text-balance sm:text-5xl lg:text-6xl">
            <RevealText once={false}>We do not build square feet.</RevealText>
            <RevealText once={false} delay={0.1}>
              <span className="text-gold-500 italic dark:text-gold-400">
                We build inheritances.
              </span>
            </RevealText>
          </h2>
          <FadeUp delay={0.2} className="mt-8 max-w-lg text-sm leading-relaxed text-ink-400 dark:text-ink-200">
            Every SPS address is conceived as something a family will speak
            of for generations — a residence that appreciates in memory as
            much as in market value. This is the only metric of success we
            have ever trusted.
          </FadeUp>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-14">
          {PURPOSE_STATS.map((stat, i) => (
            <FadeUp key={stat.label} delay={i * 0.1}>
              <p className="font-display text-5xl text-gold-600 sm:text-6xl dark:text-gold-300">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-xs tracking-[0.2em] text-ink-400 uppercase dark:text-ink-200">
                {stat.label}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
