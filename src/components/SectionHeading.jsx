export function SectionHeading({ kicker, title, align = 'center' }) {
  const alignClass =
    align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'

  return (
    <div className={`mb-12 md:mb-16 ${alignClass}`}>
      {kicker ? (
        <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-accent">
          {kicker}
        </p>
      ) : null}
      <h2 className="font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl lg:text-6xl">
        {title}
      </h2>
    </div>
  )
}
