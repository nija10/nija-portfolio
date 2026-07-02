import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouch } from '../../hooks/useIsTouch';

/**
 * Dual-ring magenta cursor.
 *  - Inner dot: tracks the pointer with no lag.
 *  - Outer ring: follows with a small spring lag, scales up over interactive
 *    elements (anything matching the selector below).
 * Hidden entirely on touch / coarse-pointer devices.
 */
export default function Cursor() {
  const isTouch = useIsTouch();

  // Raw pointer position (inner dot).
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Lagging position (outer ring) — ~4px lag feel via spring.
  const ringX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }
    document.body.classList.add('custom-cursor-active');

    const interactiveSelector =
      'a[href], button, [role="button"], input, textarea, [data-cursor="hover"]';

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as Element | null;
      setHovering(!!target?.closest(interactiveSelector));
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseout', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseout', leave);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [isTouch, x, y, visible]);

  if (isTouch) return null;

  return (
    <>
      {/* Outer ring (lagging) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 rounded-full"
        style={{
          x: ringX,
          y: ringY,
          width: 28,
          height: 28,
          marginLeft: -14,
          marginTop: -14,
          border: '1px solid rgba(255,45,120,0.6)',
          zIndex: 10000,
          opacity: visible ? 1 : 0,
        }}
        animate={{
          scale: hovering ? 2 : 1,
          borderColor: hovering
            ? 'rgba(255,45,120,1)'
            : 'rgba(255,45,120,0.6)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
      {/* Inner dot (no lag) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 rounded-full"
        style={{
          x,
          y,
          width: 6,
          height: 6,
          marginLeft: -3,
          marginTop: -3,
          backgroundColor: '#ff2d78',
          zIndex: 10001,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
