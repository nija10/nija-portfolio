import { motion } from 'framer-motion';
import type { SkillCategory } from '../../data/content';
import { fadeUp } from '../../lib/motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const TONE_TEXT: Record<SkillCategory['tone'], string> = {
  cyan: 'text-accent-cyan',
  rose: 'text-accent-rose',
  muted: 'text-text-muted',
};

interface SkillPillProps {
  label: string;
  tone: SkillCategory['tone'];
}

export default function SkillPill({ label, tone }: SkillPillProps) {
  const reduced = useReducedMotion();
  return (
    <motion.li
      variants={fadeUp(reduced)}
      className={`rounded-full bg-bg-elevated px-3 py-1.5 font-mono text-xs ${TONE_TEXT[tone]}`}
    >
      {label}
    </motion.li>
  );
}
