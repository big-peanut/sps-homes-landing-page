import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { onHeroVideoReady } from '../lib/hero-video-ready'

export function Preloader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const minDuration = 1800
    // Absolute cap so a slow/broken connection never leaves the preloader stuck.
    const maxWait = 5000
    let raf = 0
    let minTimeElapsed = false
    let videoReady = false

    function tryFinish() {
      if (minTimeElapsed && videoReady) {
        setProgress(100)
        setTimeout(() => setDone(true), 350)
      }
    }

    const unsubscribe = onHeroVideoReady(() => {
      videoReady = true
      tryFinish()
    })

    const maxWaitTimer = setTimeout(() => {
      videoReady = true
      tryFinish()
    }, maxWait)

    function tick(now: number) {
      const elapsed = now - start
      const pct = Math.min(99, Math.round((elapsed / minDuration) * 100))
      setProgress((prev) => (videoReady ? prev : pct))
      if (elapsed < minDuration) {
        raf = requestAnimationFrame(tick)
      } else {
        minTimeElapsed = true
        tryFinish()
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      unsubscribe()
      clearTimeout(maxWaitTimer)
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950 text-ivory-50"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl tracking-[0.15em] text-ivory-50 sm:text-5xl"
            >
              SPS
            </motion.p>
            <div className="h-px w-48 overflow-hidden bg-ivory-50/10 sm:w-64">
              <motion.div
                className="h-full bg-gold-400"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-sans text-xs tracking-[0.35em] text-ink-200 uppercase">
              {progress < 100 ? 'Curating Your Experience' : 'Welcome'}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
