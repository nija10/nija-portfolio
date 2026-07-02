import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const GLYPHS = '!<>-_\\/[]{}=+*^?#@%&';
const FLICKERS = 4;
const FLICKER_MS = 55;

function scramble(len: number) {
  let s = '';
  for (let i = 0; i < len; i++) {
    s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }
  return s;
}

export interface GlitchState {
  text: string;
  tone: 'magenta' | 'cyan';
}

interface GlitchTextProps {
  states: GlitchState[];
  /** ms each state is held before glitching to the next. */
  interval?: number;
  className?: string;
}

const TONE_CLASS: Record<GlitchState['tone'], string> = {
  magenta: 'text-accent-magenta text-glow-magenta',
  cyan: 'text-accent-cyan text-glow-cyan',
};

/**
 * Cycles through `states`, transitioning between them with a short burst of
 * scrambled characters (fast flickers, not a continuous loop). Reduced motion
 * swaps text instantly with no scramble.
 */
export default function GlitchText({
  states,
  interval = 3000,
  className,
}: GlitchTextProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(states[0]?.text ?? '');
  const [glitching, setGlitching] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (states.length <= 1) return;

    const clearTimers = () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };

    const cycle = window.setInterval(() => {
      const next = (index + 1) % states.length;

      if (reduced) {
        setIndex(next);
        setDisplay(states[next].text);
        return;
      }

      setGlitching(true);
      const target = states[next].text;
      const maxLen = Math.max(states[index].text.length, target.length);

      // Fire a sequence of scramble flickers, then settle on the target.
      for (let f = 0; f < FLICKERS; f++) {
        const t = window.setTimeout(() => {
          setDisplay(scramble(maxLen));
        }, f * FLICKER_MS);
        timers.current.push(t);
      }
      const settle = window.setTimeout(() => {
        setIndex(next);
        setDisplay(target);
        setGlitching(false);
      }, FLICKERS * FLICKER_MS);
      timers.current.push(settle);
    }, interval);

    return () => {
      window.clearInterval(cycle);
      clearTimers();
    };
  }, [index, interval, reduced, states]);

  const tone = states[index]?.tone ?? 'magenta';

  return (
    <span
      className={`${TONE_CLASS[tone]} ${glitching ? 'opacity-90' : ''} ${
        className ?? ''
      }`}
      aria-live="polite"
    >
      {display}
    </span>
  );
}
