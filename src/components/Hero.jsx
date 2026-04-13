import { motion } from 'framer-motion'
import { images } from '../data/images'
import { useReducedMotion } from '../hooks/useReducedMotion'

const ease = [0.22, 1, 0.36, 1]

export function Hero() {
  const reduced = useReducedMotion()

  const transition = reduced ? { duration: 0 } : { duration: 1, ease }

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.12,
        delayChildren: reduced ? 0 : 0.15,
      },
    },
  }

  const item = reduced
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0, transition },
      }

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt=""
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        {/* Readable text on all breakpoints: vignette + bottom weight */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-paper/45 via-paper/25 to-paper/92 dark:from-[#0f0e0c]/55 dark:via-[#0f0e0c]/35 dark:to-[#0f0e0c]/93"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-paper/55 via-transparent to-paper/25 dark:from-[#0f0e0c]/60 dark:to-transparent"
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex min-h-[100svh] w-full flex-col justify-center px-5 pb-14 pt-[calc(6.75rem+env(safe-area-inset-top))] text-center sm:pb-16 sm:pt-[calc(7rem+env(safe-area-inset-top))] md:px-10 md:pb-20 md:pt-[calc(7.25rem+env(safe-area-inset-top))] lg:px-12 lg:pb-24 lg:pt-[calc(7.5rem+env(safe-area-inset-top))] xl:px-16 xl:pb-28 xl:pt-[calc(8rem+env(safe-area-inset-top))]">
        <motion.div
          className="mx-auto w-full max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={container}
        >
          <motion.p
            variants={item}
            className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.4em] text-accent"
          >
            Award-caliber cuisine
          </motion.p>
          <motion.h1
            variants={item}
            className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem]"
          >
            Restrau
          </motion.h1>
          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-xl font-sans text-base font-light leading-relaxed text-muted sm:mt-6 sm:text-lg md:max-w-2xl md:text-xl lg:text-2xl lg:leading-relaxed"
          >
            Contemporary tasting menus in an intimate setting — precision, restraint, and warmth in
            every course.
          </motion.p>
          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row md:mt-12"
          >
            <a
              href="#reservations"
              className="inline-flex min-w-[200px] cursor-pointer items-center justify-center rounded-full bg-accent px-10 py-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#1a1814] shadow-lg shadow-[rgba(154,123,45,0.25)] transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:text-[#0f0e0c] dark:focus-visible:ring-offset-[#0f0e0c]"
            >
              Reserve a table
            </a>
            <a
              href="#menu"
              className="inline-flex cursor-pointer items-center justify-center border border-[var(--color-border)] bg-paper/55 px-10 py-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-[#0f0e0c]/50"
            >
              View tasting notes
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
