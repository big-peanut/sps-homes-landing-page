import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../lib/data'
import { useLeadModal } from '../lib/lead-modal'
import { useTheme } from '../lib/theme'
import { MagneticButton } from './MagneticButton'

function scrollToHash(hash: string) {
  const el = document.querySelector(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { open } = useLeadModal()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory-50/80 py-3 shadow-[0_1px_0_0_rgba(0,0,0,0.05)] backdrop-blur-xl dark:bg-ink-950/75 dark:shadow-[0_1px_0_0_rgba(255,255,255,0.06)]'
            : 'dark bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
          <a
            href="#top"
            data-cursor="hover"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="font-display text-lg tracking-[0.2em] text-ink-950 uppercase dark:text-ivory-50"
          >
            SPS <span className="text-gold-500">Homes</span>
          </a>

          <nav className="hidden items-center gap-10 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="hover"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToHash(link.href)
                }}
                className="relative text-xs font-medium tracking-[0.2em] text-ink-700 uppercase transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold-500 after:transition-all after:duration-300 hover:text-gold-600 hover:after:w-full dark:text-ivory-200 dark:hover:text-gold-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              data-cursor="hover"
              aria-label="Toggle color theme"
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-ink-900 transition-colors hover:border-gold-500/60 hover:text-gold-600 dark:border-ivory-50/15 dark:text-ivory-100 dark:hover:text-gold-400"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <MagneticButton
              onClick={() => open('General Enquiry')}
              className="hidden !py-3 !px-6 text-[11px] sm:inline-flex"
            >
              Enquire Now
            </MagneticButton>

            <button
              type="button"
              data-cursor="hover"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-ink-900 lg:hidden dark:border-ivory-50/15 dark:text-ivory-100"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-ink-950 text-ivory-50"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-display text-lg tracking-[0.2em] uppercase">
                SPS <span className="text-gold-500">Homes</span>
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-50/15"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.6 }}
                  onClick={(e) => {
                    e.preventDefault()
                    setMenuOpen(false)
                    setTimeout(() => scrollToHash(link.href), 400)
                  }}
                  className="font-display text-5xl tracking-tight text-ivory-100 transition-colors hover:text-gold-400 sm:text-6xl"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="flex items-center justify-between px-8 pb-10">
              <MagneticButton
                onClick={() => {
                  setMenuOpen(false)
                  open('General Enquiry')
                }}
              >
                Enquire Now
              </MagneticButton>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-2 text-xs tracking-[0.2em] text-ivory-200 uppercase"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
