import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const GLYPHS = '!<>-_\\/[]{}=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const CYCLES_PER_LETTER = 4;
const STAGGER_MS = 40;
const TICK_MS = 45;

function randGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

interface DecipherTextProps {
  text: string;
  start: boolean;
  className?: string;
}

/**
 * Reveals `text` letter by letter, each letter cycling through a few random
 * glyphs before settling. Letters are staggered by ~40ms. Spaces pass through.
 * For reduced motion, renders the final text immediately.
 */
export default function DecipherText({
  text,
  start,
  className,
}: DecipherTextProps) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState<string>(reduced ? text : '');

  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setDisplay(text);
      return;
    }

    // Each character gets a start tick and an end tick (in TICK units).
    const schedule = Array.from(text).map((_, i) => {
      const startTick = Math.floor((i * STAGGER_MS) / TICK_MS);
      return { startTick, endTick: startTick + CYCLES_PER_LETTER };
    });

    let tick = 0;
    let intervalId: number;

    const render = () => {
      let output = '';
      let allDone = true;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ') {
          output += ' ';
          continue;
        }
        const { startTick, endTick } = schedule[i];
        if (tick >= endTick) {
          output += ch;
        } else if (tick >= startTick) {
          output += randGlyph();
          allDone = false;
        } else {
          output += ' ';
          allDone = false;
        }
      }
      setDisplay(output);
      tick += 1;
      if (allDone) window.clearInterval(intervalId);
    };

    intervalId = window.setInterval(render, TICK_MS);
    render();

    return () => window.clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, reduced, text]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{display || ' '}</span>
    </span>
  );
}
