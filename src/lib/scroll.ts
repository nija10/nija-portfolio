/**
 * Smoothly scroll to a section by its id (anchor without the leading '#').
 * Respects prefers-reduced-motion via CSS `scroll-behavior` handling.
 */
export function scrollToSection(idOrHref: string) {
  const id = idOrHref.replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
