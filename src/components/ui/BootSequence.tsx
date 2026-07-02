import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { bootLines } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CHAR_MS = 18;
const LINE_GAP_MS = 90;
const END_PAUSE_MS = 250;

interface BootSequenceProps {
  onComplete: () => void;
}

/**
 * Full-screen terminal boot overlay. Types each line char-by-char in cyan,
 * then fades out. Skippable via the [skip] link. Instant for reduced-motion.
 */
export default function BootSequence({ onComplete }: BootSequenceProps) {
  const reduced = useReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    setDone(true);
  };

  // Reduced motion: skip the typing, show all lines, brief hold, then done.
  useEffect(() => {
    if (!reduced) return;
    setLineIndex(bootLines.length);
    const t = setTimeout(finish, 300);
    return () => clearTimeout(t);
  }, [reduced]);

  // Typewriter driver.
  useEffect(() => {
    if (reduced || done) return;
    if (lineIndex >= bootLines.length) {
      const t = setTimeout(finish, END_PAUSE_MS);
      return () => clearTimeout(t);
    }

    const currentLine = bootLines[lineIndex];
    if (charIndex < currentLine.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), CHAR_MS);
      return () => clearTimeout(t);
    }

    // Line complete — brief gap, then move to next line.
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, LINE_GAP_MS);
    return () => clearTimeout(t);
  }, [reduced, done, lineIndex, charIndex]);

  const visibleLines = bootLines.slice(0, lineIndex);
  const typing =
    lineIndex < bootLines.length
      ? bootLines[lineIndex].slice(0, charIndex)
      : null;

  return (
    <motion.div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-bg-primary px-6"
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (done) onComplete();
      }}
      aria-hidden
    >
      <div className="w-full max-w-xl font-mono text-sm leading-relaxed text-accent-cyan sm:text-base">
        {visibleLines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        {typing !== null && (
          <div>
            {typing}
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent-cyan align-middle" />
          </div>
        )}
      </div>

      <button
        onClick={finish}
        className="absolute bottom-6 right-6 font-mono text-xs text-text-muted transition-colors hover:text-accent-magenta"
      >
        [skip]
      </button>
    </motion.div>
  );
}
