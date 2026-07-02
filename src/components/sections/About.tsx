import { motion } from 'framer-motion';
import { about } from '../../data/content';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SectionHeader from '../ui/SectionHeader';

export default function About() {
  const reduced = useReducedMotion();
  const item = fadeUp(reduced);

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-5 md:gap-16">
        {/* Left column — text (60%) */}
        <div className="md:col-span-3">
          <SectionHeader label={about.label} heading={about.heading} />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainer(reduced)}
            className="mt-8 space-y-5"
          >
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={item}
                className="text-base leading-relaxed text-text-primary/90 md:text-lg"
              >
                {p}
              </motion.p>
            ))}

            {/* Stat chips */}
            <motion.ul
              variants={item}
              className="flex flex-wrap gap-3 pt-4"
            >
              {about.stats.map((chip) => (
                <li
                  key={chip.label}
                  className="rounded-full border border-accent-magenta/60 px-4 py-1.5 font-mono text-xs text-text-primary"
                >
                  {chip.label}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        {/* Right column — illustration placeholder (40%) */}
        <div className="flex items-start justify-center md:col-span-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={item}
            className="relative aspect-square w-full max-w-[400px]"
          >
            {/* Main about image — save the portrait to public/illustrations/about.jpg.
                Falls back to the scan-frame placeholder when about.image is ''. */}
            <div
              className={`scan-frame relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg p-1 ${
                about.image
                  ? 'border border-accent-magenta/40 bg-bg-surface'
                  : 'border border-dashed border-accent-magenta/40 bg-bg-surface/40'
              }`}
            >
              <span className="scan-corner" aria-hidden />
              {about.image ? (
                <img
                  src={about.image}
                  alt={about.imageAlt}
                  loading="lazy"
                  className="h-full w-full rounded object-cover"
                  style={{
                    objectPosition: 'center 20%',
                    filter: 'saturate(1.05) contrast(1.02)',
                  }}
                />
              ) : (
                <span className="text-center font-mono text-xs text-text-muted">
                  [ illustration — to be placed ]
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
