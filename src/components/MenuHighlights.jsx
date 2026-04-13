import { motion } from 'framer-motion'
import { menuHighlights } from '../data/menu'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './SectionHeading'

export function MenuHighlights() {
  const reduced = useReducedMotion()

  return (
    <section id="menu" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          {...(reduced
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: '-60px' },
                transition: { duration: 0.7 },
              })}
        >
          <SectionHeading kicker="Menu" title="Highlights from the tasting" />
        </motion.div>
        <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
          {menuHighlights.map((item, i) => (
            <motion.li
              key={item.name}
              {...(reduced
                ? {}
                : {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, margin: '-40px' },
                    transition: { duration: 0.55, delay: i * 0.06 },
                  })}
              className="group relative overflow-hidden rounded-sm border border-[var(--color-border)] bg-surface/40 p-8 transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-ink/5 dark:bg-surface/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink md:text-3xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 font-sans text-sm font-light text-muted">{item.detail}</p>
                </div>
                <p className="shrink-0 font-serif text-xl text-accent">{item.price}</p>
              </div>
              <p className="mt-6 inline-flex font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                {item.note}
              </p>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px scale-x-0 bg-accent/60 transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
