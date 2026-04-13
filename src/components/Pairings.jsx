import { motion } from 'framer-motion'
import { images } from '../data/images'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './SectionHeading'

export function Pairings() {
  const reduced = useReducedMotion()

  const block = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.75 },
      }

  return (
    <section
      id="pairings"
      className="border-t border-[var(--color-border)] py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div className="relative order-2 min-h-[260px] w-full md:order-1 md:min-h-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface shadow-xl ring-1 ring-ink/10 dark:ring-ink/20">
            <img
              src={images.pairings}
              alt="Wine glasses and bottle for pairing service"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <motion.div className="order-1 md:order-2" {...block}>
          <SectionHeading kicker="Wine" title="Pairings with intention" align="left" />
          <div className="space-y-6 font-sans text-base font-light leading-relaxed text-muted md:text-lg">
            <p>
              Our cellar favors small producers and precise expressions — the glass should lift the
              dish, never shout over it.
            </p>
            <p>
              Optional pairings are composed nightly with the tasting menu, or choose from a
              concise list of bottles chosen for clarity and balance.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
