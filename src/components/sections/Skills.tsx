import { motion } from 'framer-motion';
import { skills } from '../../data/content';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SectionHeader from '../ui/SectionHeader';
import SkillPill from '../ui/SkillPill';

export default function Skills() {
  const reduced = useReducedMotion();

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeader label={skills.label} heading={skills.heading} />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {skills.categories.map((cat) => (
          <motion.div
            key={cat.id}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUp(reduced)}
            className="rounded-lg border border-accent-magenta/10 bg-bg-surface p-6 shadow-card"
          >
            <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-text-muted">
              {cat.title}
            </h3>
            <motion.ul
              variants={staggerContainer(reduced)}
              className="flex flex-wrap gap-2"
            >
              {cat.skills.map((skill) => (
                <SkillPill key={skill} label={skill} tone={cat.tone} />
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
