import { motion } from 'framer-motion';
import { projects } from '../../data/content';
import { staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SectionHeader from '../ui/SectionHeader';
import ProjectCard from '../ui/ProjectCard';

export default function Projects() {
  const reduced = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <SectionHeader label={projects.label} heading={projects.heading} />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainer(reduced)}
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {projects.items.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
}
