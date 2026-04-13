import { site } from '../config/site'
import { useTheme } from '../hooks/useTheme'

const links = [
  { href: '#philosophy', label: 'Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#pairings', label: 'Pairings' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#private', label: 'Salon' },
  { href: '#journal', label: 'Notes' },
  { href: '#reservations', label: 'Reserve' },
]

function NavLinks({ className }) {
  return (
    <>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className={
            className ??
            'cursor-pointer font-sans text-[10px] font-medium uppercase tracking-widest text-muted transition-colors duration-300 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-offset-[#0f0e0c] sm:text-[11px] md:text-sm'
          }
        >
          {l.label}
        </a>
      ))}
    </>
  )
}

export function Header() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--color-border)] bg-paper/80 backdrop-blur-md transition-colors duration-300 dark:bg-[#0f0e0c]/85">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex h-14 items-center justify-between md:h-20">
          <a
            href="#hero"
            className="relative z-10 font-serif text-xl font-semibold tracking-tight text-ink transition-opacity duration-300 hover:opacity-80 md:text-2xl"
          >
            {site.name}
          </a>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden max-w-[min(56vw,30rem)] -translate-x-1/2 -translate-y-1/2 flex-wrap items-center justify-center gap-x-3 gap-y-1 md:flex md:max-w-none md:gap-x-4 lg:gap-x-5 xl:gap-x-6"
          >
            <NavLinks />
          </nav>

          <div className="relative z-10 flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="cursor-pointer rounded-full border border-[var(--color-border)] p-2.5 text-ink transition-colors duration-300 hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <a
              href="#reservations"
              className="hidden cursor-pointer rounded-full bg-ink px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest text-paper transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
            >
              Book
            </a>
          </div>
        </div>

        <nav
          aria-label="Primary mobile"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[var(--color-border)] py-3 md:hidden"
        >
          <NavLinks />
        </nav>
      </div>
    </header>
  )
}

function MoonIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
      />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      />
    </svg>
  )
}
