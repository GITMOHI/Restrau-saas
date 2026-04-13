import { site } from '../config/site'

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-surface/50 py-16 dark:bg-surface/20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          <p className="font-serif text-2xl font-semibold text-ink">{site.name}</p>
          <p className="mt-3 max-w-xs font-sans text-sm font-light leading-relaxed text-muted">
            18 Meridian Lane, Hudson Yards
            <br />
            New York, NY 10001
          </p>
        </div>
        <div className="font-sans text-sm text-muted">
          <p className="font-semibold uppercase tracking-widest text-ink">Hours</p>
          <p className="mt-3">Tue–Sat · 5:30pm — late</p>
          <p>Sun–Mon · private events only</p>
        </div>
        <div className="flex gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer rounded-full border border-[var(--color-border)] p-3 text-ink transition-colors duration-300 hover:border-accent/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://example.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer rounded-full border border-[var(--color-border)] p-3 text-ink transition-colors duration-300 hover:border-accent/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Contact"
          >
            <MailIcon />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-6xl px-5 text-center font-sans text-xs text-muted md:px-8">
        © {new Date().getFullYear()} {site.name}. Crafted for demonstration.
      </p>
    </footer>
  )
}

function InstagramIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6h16v12H4V6zm0 0l8 6 8-6"
      />
    </svg>
  )
}
