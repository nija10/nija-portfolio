import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, VIEWPORT_ONCE } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import DecipherText from './DecipherText';

interface SectionHeaderProps {
  label: string;
  heading: string;
  align?: 'left' | 'center';
}

/**
 * Consistent `// label` + big heading pairing used at the top of sections.
 * The heading sits static until hovered; each hover re-runs the matrix-style
 * decipher glitch (remount via `key`). Reduced-motion users get plain text.
 */
export default function SectionHeader({
  label,
  heading,
  align = 'left',
}: SectionHeaderProps) {
  const reduced = useReducedMotion();
  // 0 = never hovered (plain text); each hover bumps this to replay the effect.
  const [replay, setReplay] = useState(0);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={fadeUp(reduced)}
      className={align === 'center' ? 'text-center' : 'text-left'}
    >
      <p className="section-label mb-3">{label}</p>
      <h2
        className="section-heading inline-block cursor-default"
        onMouseEnter={() => !reduced && setReplay((r) => r + 1)}
        data-cursor="hover"
      >
        {replay === 0 ? (
          <span>{heading}</span>
        ) : (
          <DecipherText key={replay} text={heading} start />
        )}
      </h2>
    </motion.div>
  );
}
