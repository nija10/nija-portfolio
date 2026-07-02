import { motion } from 'framer-motion';
import { experience } from '../../data/content';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SectionHeader from '../ui/SectionHeader';

export default function Experience() {
  const reduced = useReducedMotion();
  const item = fadeUp(reduced);

  return (
    <section
      id="experience"
      className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <SectionHeader label={experience.label} heading={experience.heading} />

      <motion.ol
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainer(reduced)}
        className="mt-10 space-y-6"
      >
        {experience.items.map((job) => (
          <motion.li
            key={`${job.org}-${job.role}`}
            variants={item}
            className="relative rounded-lg border border-accent-magenta/15 bg-bg-surface p-6 shadow-card transition-colors duration-200 hover:border-accent-magenta/40 md:pl-8"
          >
            {/* Accent rail */}
            <span
              aria-hidden
              className="absolute left-0 top-6 hidden h-[calc(100%-3rem)] w-0.5 rounded bg-accent-magenta/50 md:block"
            />

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-lg font-semibold text-text-primary">
                {job.role}
                <span className="text-accent-magenta"> @ </span>
                <span className="text-text-primary/90">{job.org}</span>
              </h3>
              <span className="font-mono text-xs text-accent-cyan">
                {job.period}
              </span>
            </div>

            <ul className="mt-4 space-y-2">
              {job.points.map((point, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm leading-relaxed text-text-muted"
                >
                  <span className="mt-1 select-none font-mono text-accent-magenta">
                    ▸
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
