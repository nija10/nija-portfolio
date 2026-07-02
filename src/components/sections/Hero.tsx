import { motion } from 'framer-motion';
import { ChevronDown, ArrowDown } from 'lucide-react';
import { meta, heroCtas } from '../../data/content';
import { scrollToSection } from '../../lib/scroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import GlitchText from '../ui/GlitchText';

interface HeroProps {
  /** Set true once the boot sequence has finished — kicks off text animations. */
  start: boolean;
}

export default function Hero({ start }: HeroProps) {
  const reduced = useReducedMotion();

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    animate: start ? { opacity: 1, y: 0 } : { opacity: 0, y: reduced ? 0 : 20 },
    transition: {
      duration: reduced ? 0.001 : 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
      delay: reduced ? 0 : delay,
    },
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      {/* ILLUSTRATION: hero background accent — subtle, bottom-right.
          Drop a transparent PNG here and position absolutely. */}
      {/* <img src="/illustrations/hero-accent.png" alt="" className="pointer-events-none absolute bottom-8 right-8 w-40 opacity-70 md:w-56" aria-hidden /> */}

      <div className="relative z-10 flex flex-col items-center">
        {/* Mono label */}
        <motion.p
          {...fade(0.1)}
          className="mb-6 font-mono text-sm text-accent-cyan sm:text-base"
        >
          {meta.tagline}
        </motion.p>

        {/* Name — pure-CSS CRT / chromatic-aberration glitch (see .glitch-name) */}
        <motion.h1
          {...fade(0.3)}
          className="font-display font-extrabold leading-none text-text-primary"
          style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
        >
          <span className="glitch-name">{meta.name}</span>
        </motion.h1>

        {/* Glitching title line */}
        <motion.div
          {...fade(0.6)}
          className="mt-6 h-8 font-display text-xl font-medium sm:h-10 sm:text-2xl md:text-3xl"
        >
          <GlitchText states={meta.titleStates} interval={3000} />
        </motion.div>

        {/* CTAs */}
        <motion.div
          {...fade(0.8)}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <button
            onClick={() => scrollToSection(heroCtas.primary.href)}
            className="group inline-flex items-center gap-2 rounded-md bg-accent-magenta px-6 py-3 font-mono text-sm text-bg-primary shadow-glow-magenta transition-transform duration-200 hover:scale-[1.03]"
          >
            {heroCtas.primary.label}
            <ArrowDown
              size={16}
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>
          <button
            onClick={() => scrollToSection(heroCtas.secondary.href)}
            className="inline-flex items-center gap-2 rounded-md border border-accent-magenta px-6 py-3 font-mono text-sm text-accent-magenta transition-colors duration-200 hover:bg-accent-magenta/10"
          >
            {heroCtas.secondary.label}
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        {...fade(1.1)}
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted transition-colors hover:text-accent-magenta"
        aria-label="Scroll to about"
      >
        <motion.span
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="block"
        >
          <ChevronDown size={26} />
        </motion.span>
      </motion.button>
    </section>
  );
}
