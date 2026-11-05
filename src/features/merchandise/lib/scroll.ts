/**
 * Glides to a section on the store page (instantly with reduced motion) and
 * records it in the URL hash without a navigation. Returns false when the
 * section isn't on this page, so callers can fall back to a real link.
 *
 * Sections set their own `scroll-margin-top` to clear the fixed site bar.
 */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });

  const url = new URL(window.location.href);
  url.hash = id;
  window.history.replaceState(window.history.state, "", url);
  return true;
}

/**
 * onClick for an in-page anchor (`<a href="#shop">`): smooth-scrolls when the
 * section is here, otherwise lets the link navigate as normal.
 */
export function handleSectionLink(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  if (scrollToSection(id)) event.preventDefault();
}
