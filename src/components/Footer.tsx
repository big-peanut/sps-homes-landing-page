import { ArrowUp } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '../lib/data'
import { InstagramIcon, LinkedInIcon, YoutubeIcon } from './SocialIcons'

export function Footer() {
  return (
    <footer className="border-t border-ink-900/10 bg-ivory-50 pt-20 pb-8 text-ink-950 dark:border-ivory-50/10 dark:bg-ink-950 dark:text-ivory-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 border-b border-ink-900/10 pb-14 lg:grid-cols-[2fr_1fr_1fr_1fr] dark:border-ivory-50/10">
          <div>
            <p className="font-display text-2xl tracking-[0.15em] text-ink-950 uppercase dark:text-ivory-50">
              SPS <span className="text-gold-500">Homes</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400 dark:text-ink-200">
              {COMPANY.name} — building addresses of distinction across
              India for over three decades.
            </p>
            <div className="mt-6 flex gap-3">
              {[InstagramIcon, LinkedInIcon, YoutubeIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  data-cursor="hover"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 text-ink-700 transition-colors hover:border-gold-500/60 hover:text-gold-600 dark:border-ivory-50/15 dark:text-ivory-200 dark:hover:text-gold-400"
                >
                  <Icon width={15} height={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] text-gold-600 uppercase dark:text-gold-400">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-400 dark:text-ink-200">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor="hover"
                    className="transition-colors hover:text-gold-600 dark:hover:text-gold-400"
                    onClick={(e) => {
                      e.preventDefault()
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] text-gold-600 uppercase dark:text-gold-400">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-400 dark:text-ink-200">
              <li>{COMPANY.phone}</li>
              <li>{COMPANY.email}</li>
              <li>{COMPANY.address}</li>
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] text-gold-600 uppercase dark:text-gold-400">
              Compliance
            </p>
            <p className="mt-5 text-xs leading-relaxed text-ink-400 dark:text-ink-200">
              {COMPANY.rera}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-ink-400 sm:flex-row dark:text-ink-400">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <button
            type="button"
            data-cursor="hover"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 rounded-full border border-ink-900/10 px-4 py-2 text-ink-700 transition-colors hover:border-gold-500/60 hover:text-gold-600 dark:border-ivory-50/15 dark:text-ivory-200 dark:hover:text-gold-400"
          >
            Back to top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  )
}
