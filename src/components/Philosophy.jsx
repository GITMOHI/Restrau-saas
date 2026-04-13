import { motion } from 'framer-motion'
import { images } from '../data/images'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './SectionHeading'

export function Philosophy() {
  const reduced = useReducedMotion()
  const motionProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section
      id="philosophy"
      className="border-t border-[var(--color-border)] bg-surface/50 py-24 dark:bg-surface/30 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <motion.div {...motionProps}>
          <SectionHeading
            kicker="Philosophy"
            title="A quiet devotion to craft"
            align="left"
          />
          <div className="space-y-6 font-sans text-base font-light leading-relaxed text-muted md:text-lg">
            <p>
              We cook in small movements — a sear, a glaze, a breath of smoke — so the plate reads
              like a sentence you want to finish slowly.
            </p>
            <p>
              Ingredients arrive with provenance; techniques honor tradition while leaving room for
              surprise. Service is attentive yet invisible, like a well-tuned dining room should
              feel.
            </p>
          </div>
        </motion.div>

        {/* Static wrapper: avoids Framer opacity stuck at 0; explicit min height for layout */}
        <div className="relative min-h-[280px] w-full md:min-h-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface shadow-xl ring-1 ring-ink/10 dark:ring-ink/20">
            <img
              src={images.philosophy}
              alt="Chef preparing ingredients with care in the kitchen"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
