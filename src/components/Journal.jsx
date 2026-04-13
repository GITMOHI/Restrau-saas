import { motion } from 'framer-motion'
import { images } from '../data/images'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './SectionHeading'

export function Journal() {
  const reduced = useReducedMotion()

  const block = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-40px' },
        transition: { duration: 0.65 },
      }

  return (
    <section id="journal" className="border-t border-[var(--color-border)] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 overflow-hidden rounded-sm border border-[var(--color-border)] bg-surface/30 dark:bg-surface/15 lg:grid-cols-2">
          <div className="relative min-h-[220px] lg:min-h-full">
            <img
              src={images.journal}
              alt="Ingredients and preparation on a kitchen counter"
              className="h-full min-h-[220px] w-full object-cover object-center lg:absolute lg:inset-0 lg:min-h-full"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <motion.div {...block} className="flex flex-col justify-center px-8 py-12 md:px-12 md:py-16">
            <SectionHeading kicker="Journal" title="Notes from the pass" align="left" />
            <blockquote className="mt-6 border-l-2 border-accent pl-6 font-serif text-2xl font-medium leading-snug text-ink md:text-3xl">
              &ldquo;We chase clarity — a sauce that tastes like itself, a vegetable that still
              remembers the field.&rdquo;
            </blockquote>
            <p className="mt-8 font-sans text-sm font-light leading-relaxed text-muted">
              Seasonal menus rotate as produce shifts; the kitchen diary on our site (coming soon)
              will follow the same rhythm — for now, ask your server what arrived this morning.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
