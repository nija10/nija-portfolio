/**
 * Full-viewport scanline overlay. Purely decorative and non-interactive.
 * Kept subtle — only visible on close inspection.
 */
export default function Scanlines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0"
      style={{
        zIndex: 9999,
        background:
          'repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)',
      }}
    />
  );
}
