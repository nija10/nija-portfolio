import { motion } from 'framer-motion';
import { Trophy, Award, type LucideIcon } from 'lucide-react';
import type { Achievement } from '../../data/content';
import { achievements } from '../../data/content';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SectionHeader from '../ui/SectionHeader';

const ICONS: Record<Achievement['icon'], LucideIcon> = {
  trophy: Trophy,
  award: Award,
};

export default function Achievements() {
  const reduced = useReducedMotion();
  const item = fadeUp(reduced);

  return (
    <section
      id="achievements"
      className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <SectionHeader label={achievements.label} heading={achievements.heading} />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainer(reduced)}
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {achievements.items.map((ach) => {
          const Icon = ICONS[ach.icon];
          return (
            <motion.div
              key={ach.title}
              variants={item}
              className="group flex gap-4 rounded-lg border border-accent-magenta/20 bg-bg-surface p-6 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent-magenta hover:shadow-glow-magenta"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-accent-magenta/40 bg-bg-elevated text-accent-magenta transition-colors duration-200 group-hover:shadow-glow-magenta">
                <Icon size={20} />
              </div>
              <div>
                <p className="mb-2 font-mono text-[0.7rem] text-accent-cyan">
                  {ach.meta}
                </p>
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  {ach.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {ach.detail}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
