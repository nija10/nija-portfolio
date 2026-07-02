import type { Variants } from 'framer-motion';

/** Shared entrance easing from the design spec. */
export const EASE_ENTRANCE = [0.22, 1, 0.36, 1] as const;

/**
 * Container that staggers its children by 0.08s. Pair with `fadeUp` items.
 * Pass `reduced` to collapse motion for prefers-reduced-motion users.
 */
export function staggerContainer(reduced: boolean): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.08,
        delayChildren: reduced ? 0 : 0.05,
      },
    },
  };
}

/** Standard fade-up entrance: y 20 → 0, opacity 0 → 1, 0.5s. */
export function fadeUp(reduced: boolean): Variants {
  return {
    hidden: { opacity: 0, y: reduced ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0.001 : 0.5,
        ease: EASE_ENTRANCE,
      },
    },
  };
}

/** Shared viewport config so sections reveal once, slightly before fully in view. */
export const VIEWPORT_ONCE = { once: true, margin: '0px 0px -80px 0px' } as const;
