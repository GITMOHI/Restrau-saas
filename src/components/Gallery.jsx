import { motion } from 'framer-motion'
import { images } from '../data/images'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SectionHeading } from './SectionHeading'

export function Gallery() {
  const reduced = useReducedMotion()

  return (
    <section
      id="gallery"
      className="border-t border-[var(--color-border)] bg-surface/30 py-24 dark:bg-surface/15 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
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
          <SectionHeading kicker="The room" title="An evening in motion" />
        </motion.div>

        {/* Mobile / tablet: horizontal strip; large screens: masonry-style grid */}
        <div className="flex gap-4 overflow-x-auto pb-4 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0 xl:gap-6 [&::-webkit-scrollbar]:hidden">
          {images.gallery.map((img, i) => (
            <motion.figure
              key={`${img.src}-${i}`}
              {...(reduced
                ? {}
                : {
                    initial: { opacity: 0, x: 16 },
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { once: true },
                    transition: { duration: 0.5, delay: i * 0.04 },
                  })}
              className="relative w-[78vw] shrink-0 overflow-hidden rounded-sm lg:w-auto lg:shrink"
            >
              <div className="aspect-[4/5] w-full lg:aspect-[3/4]">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </div>
              <figcaption className="sr-only">{img.alt}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
