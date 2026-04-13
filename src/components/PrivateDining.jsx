import { motion } from 'framer-motion'
import { images } from '../data/images'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './SectionHeading'

export function PrivateDining() {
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
      id="private"
      className="border-t border-[var(--color-border)] bg-surface/40 py-24 dark:bg-surface/20 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <motion.div {...block}>
          <SectionHeading
            kicker="Private"
            title={"The Salon & the Chef's table"}
            align="left"
          />
          <div className="space-y-6 font-sans text-base font-light leading-relaxed text-muted md:text-lg">
            <p>
              Host celebrations, client dinners, or a quiet milestone in a room designed for
              conversation — acoustics softened, light lowered, service choreographed.
            </p>
            <p>
              The chef&apos;s table overlooks the pass for guests who want the theatre of the line
              without sacrificing comfort.
            </p>
            <a
              href="#reservations"
              className="inline-flex cursor-pointer font-sans text-sm font-semibold uppercase tracking-widest text-accent underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Inquire when you reserve
            </a>
          </div>
        </motion.div>
        <div className="relative min-h-[260px] w-full md:min-h-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface shadow-xl ring-1 ring-ink/10 dark:ring-ink/20">
            <img
              src={images.privateDining}
              alt="Private dining room set for an intimate dinner"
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
