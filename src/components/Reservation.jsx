import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './SectionHeading'

const initial = {
  name: '',
  date: '',
  guests: '2',
  note: '',
}

export function Reservation() {
  const reduced = useReducedMotion()
  const [form, setForm] = useState(initial)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reservations" className="py-24 md:py-32">
      <div className="mx-auto max-w-xl px-5 md:px-8">
        <motion.div
          {...(reduced
            ? {}
            : {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.65 },
              })}
        >
          <SectionHeading kicker="Reservations" title="Request a table" />
          <p className="-mt-8 mb-12 text-center font-sans text-sm font-light text-muted">
            Front-end demo only — no booking is transmitted.
          </p>
        </motion.div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-sm border border-[var(--color-border)] bg-surface/40 p-8 dark:bg-surface/25"
        >
          <div>
            <label htmlFor="name" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-widest text-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full border-b border-[var(--color-border)] bg-transparent py-3 font-sans text-ink outline-none transition-colors duration-300 focus:border-accent"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-widest text-muted">
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                required
                value={form.date}
                onChange={handleChange}
                className="w-full cursor-pointer border-b border-[var(--color-border)] bg-transparent py-3 font-sans text-ink outline-none transition-colors duration-300 focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="guests" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-widest text-muted">
                Guests
              </label>
              <select
                id="guests"
                name="guests"
                value={form.guests}
                onChange={handleChange}
                className="w-full cursor-pointer border-b border-[var(--color-border)] bg-transparent py-3 font-sans text-ink outline-none transition-colors duration-300 focus:border-accent"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={String(n)}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="note" className="mb-2 block font-sans text-xs font-semibold uppercase tracking-widest text-muted">
              Occasion or dietary notes
            </label>
            <textarea
              id="note"
              name="note"
              rows={3}
              value={form.note}
              onChange={handleChange}
              className="w-full resize-y border border-[var(--color-border)] bg-paper/50 p-4 font-sans text-sm text-ink outline-none transition-colors duration-300 focus:border-accent dark:bg-[#0f0e0c]/40"
            />
          </div>
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-ink py-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-paper transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-paper dark:text-ink"
          >
            Submit request
          </button>
        </form>

        <AnimatePresence>
          {submitted ? (
            <motion.div
              role="status"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35 }}
              className="mt-8 rounded-sm border border-accent/40 bg-accent/10 px-6 py-4 text-center font-sans text-sm text-ink"
            >
              Thank you — your request has been noted. Our maître d&apos; would call you here in a
              real service.
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}
