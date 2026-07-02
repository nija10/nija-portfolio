import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Project } from '../../data/content';
import { fadeUp } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import CardMedia, { type CardMediaHandle } from './CardMedia';

interface ProjectCardProps {
  project: Project;
}

/**
 * Shared card shell. Variant A = technical/security treatment (cyan tags,
 * mono "scan" header). Variant B = design treatment (image/mockup slot with
 * corner-bracket scan frame, rose tags).
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  const reduced = useReducedMotion();
  const isDesign = project.variant === 'B';
  const mediaRef = useRef<CardMediaHandle>(null);

  const tagClass = isDesign
    ? 'border-accent-rose/40 text-accent-rose'
    : 'border-accent-cyan/30 text-accent-cyan';

  const linkClass = isDesign ? 'text-accent-rose' : 'text-accent-magenta';
  const linkLabel = isDesign ? 'view design' : 'view project';

  // A card is only a real link when it has a URL that isn't the '#' placeholder.
  // Placeholder cards render as a static showcase (no anchor, no CTA).
  const hasLink = !!project.href && project.href !== '#';
  const isExternal = hasLink && project.href.startsWith('http');

  return (
    <motion.a
      href={hasLink ? project.href : undefined}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      variants={fadeUp(reduced)}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      onMouseEnter={() => mediaRef.current?.play()}
      onMouseLeave={() => mediaRef.current?.reset()}
      onFocus={() => mediaRef.current?.play()}
      onBlur={() => mediaRef.current?.reset()}
      className={`group flex h-full flex-col rounded-lg border border-accent-magenta/20 bg-bg-surface p-5 shadow-card transition-[border-color,box-shadow] duration-200 hover:border-accent-magenta hover:shadow-glow-magenta ${
        hasLink ? '' : 'cursor-default'
      }`}
    >
      {isDesign ? (
        /* Variant B — mockup / looping preview with corner-bracket scan frame */
        <CardMedia ref={mediaRef} project={project} />
      ) : (
        /* Variant A — mono scan header */
        <p className="mb-3 font-mono text-xs text-accent-cyan">
          {'> scanning: '}
          <span className="text-accent-cyan/90">{project.scanName}</span>
        </p>
      )}

      <h3 className="font-display text-lg font-semibold text-text-primary">
        {project.title}
      </h3>

      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-text-muted">
        {project.description}
      </p>

      {/* Tags */}
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className={`rounded border px-2 py-0.5 font-mono text-[0.7rem] ${tagClass}`}
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* Bottom link — only shown when there's a real destination */}
      {hasLink && (
        <span
          className={`mt-5 inline-flex items-center gap-1 font-mono text-sm ${linkClass}`}
        >
          {`[ ${linkLabel} `}
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
          {' ]'}
        </span>
      )}
    </motion.a>
  );
}
