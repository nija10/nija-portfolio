import { motion } from 'framer-motion';
import { Linkedin, Github, Mail } from 'lucide-react';
import type { ContactLink } from '../../data/content';
import { contact } from '../../data/content';
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SectionHeader from '../ui/SectionHeader';

const ICONS = {
  linkedin: Linkedin,
  github: Github,
  mail: Mail,
} as const;

const STYLES: Record<ContactLink['style'], string> = {
  'magenta-fill':
    'bg-accent-magenta text-bg-primary shadow-glow-magenta hover:scale-[1.03]',
  'magenta-ghost':
    'border border-accent-magenta text-accent-magenta hover:bg-accent-magenta/10',
  'cyan-ghost':
    'border border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10',
};

export default function Contact() {
  const reduced = useReducedMotion();
  const item = fadeUp(reduced);

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-32"
    >
      <div className="flex flex-col items-center">
        <SectionHeader
          label={contact.label}
          heading={contact.heading}
          align="center"
        />

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={item}
          className="mt-6 max-w-xl text-base leading-relaxed text-text-muted"
        >
          {contact.body}
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer(reduced)}
          className="mt-10 flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row"
        >
          {contact.links.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  link.href.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                variants={item}
                className={`inline-flex items-center gap-2 rounded-full px-7 py-3 font-mono text-sm transition-all duration-200 ${STYLES[link.style]}`}
              >
                <Icon size={18} />
                {link.label}
              </motion.a>
            );
          })}
        </motion.div>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={item}
          className="mt-8 font-mono text-xs text-text-muted"
        >
          {contact.responseTime}
        </motion.p>
      </div>
    </section>
  );
}
