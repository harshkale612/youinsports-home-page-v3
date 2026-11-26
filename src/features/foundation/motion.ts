/** The site's house easing (motion `ease` arrays). */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** A block rising into place as it scrolls into view, once. */
export function reveal(delay = 0, distance = 22) {
  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -12% 0px" },
    transition: { duration: 0.8, ease: EASE, delay },
  } as const;
}

/** `animation-delay` for one step of the hero's CSS entrance. */
export const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

/**
 * Takes a click on an in-page link to its section: smoothly, or straight
 * there with reduced motion. Focus moves with it (sections are `tabIndex={-1}`),
 * so the next Tab carries on from the section rather than from the link.
 */
export function goToSection(event: React.MouseEvent, id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  target.focus({ preventScroll: true });
}
