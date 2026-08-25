import { useMemo, useState } from 'react'
import { PropertyCard } from '../components/PropertyCard'
import { PropertyLightbox } from '../components/PropertyLightbox'
import { RevealText } from '../components/RevealText'
import { PROPERTIES, type Property } from '../lib/data'

const FILTERS = ['All', 'Residential', 'Commercial', 'Township'] as const

export function OurPresence() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [active, setActive] = useState<Property | null>(null)

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? PROPERTIES
        : PROPERTIES.filter((p) => p.type === filter),
    [filter],
  )

  const cities = useMemo(
    () => Array.from(new Set(PROPERTIES.map((p) => p.city))),
    [],
  )

  return (
    <section
      id="presence"
      className="relative bg-ivory-50 py-28 text-ink-950 lg:py-40 dark:bg-ink-950 dark:text-ivory-50"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-14 flex flex-col gap-8 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs tracking-[0.35em] text-gold-600 uppercase dark:text-gold-400">
              Our Presence
            </p>
            <h2 className="font-display mt-4 max-w-xl text-4xl leading-tight font-light text-balance sm:text-5xl lg:text-6xl">
              <RevealText>Across {cities.length} cities,</RevealText>
              <RevealText delay={0.1}>
                <span className="text-gold-500 italic">one standard.</span>
              </RevealText>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                data-cursor="hover"
                onClick={() => setFilter(f)}
                className={`rounded-full border px-5 py-2 text-xs tracking-[0.15em] uppercase transition-colors ${
                  filter === f
                    ? 'border-gold-500 bg-gold-500 text-ink-950'
                    : 'border-ink-900/15 text-ink-700 hover:border-gold-500/60 hover:text-gold-600 dark:border-ivory-50/20 dark:text-ivory-200 dark:hover:text-gold-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={i}
              onOpen={setActive}
            />
          ))}
        </div>
      </div>

      <PropertyLightbox property={active} onClose={() => setActive(null)} />
    </section>
  )
}
