/**
 * Glides to an element on the page (instantly with reduced motion), leaving
 * the URL alone. Returns false when there is no such element.
 *
 * Sections set their own `scroll-margin-top` to clear the sticky store bar.
 */
export function scrollToElement(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  return true;
}

/**
 * Glides to a section on the store page and records it in the URL hash
 * without a navigation. Returns false when the section isn't on this page,
 * so callers can fall back to a real link.
 */
export function scrollToSection(id: string) {
  if (!scrollToElement(id)) return false;
  const url = new URL(window.location.href);
  url.hash = id;
  window.history.replaceState(window.history.state, "", url);
  return true;
}

function isPlainClick(event: React.MouseEvent<HTMLAnchorElement>) {
  return !(event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0);
}

/**
 * onClick for an in-page anchor (`<a href="#shop">`): smooth-scrolls when the
 * section is here, otherwise lets the link navigate as normal.
 */
export function handleSectionLink(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
  if (!isPlainClick(event)) return;
  if (scrollToSection(id)) event.preventDefault();
}

/**
 * Takes the store page to `href` in place. When the filters in it differ
 * from the page's, the new URL is pushed with the native History API, which
 * the Next router follows (`useSearchParams`, and with it the collection)
 * without a round trip to the server; Back returns to the previous filters.
 * Then the page glides to the section.
 */
export function goToStoreSection(href: string) {
  const url = new URL(href, window.location.href);
  const id = url.hash.slice(1);
  if (url.search !== window.location.search) {
    window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
    scrollToElement(id);
  } else {
    scrollToSection(id);
  }
}

/**
 * onClick for a link into the store page that may carry filters, such as
 * `/merchandise?category=apparel#shop`. On the store page itself it goes
 * there in place (see `goToStoreSection`); anywhere else the link navigates
 * normally.
 */
export function handleStoreLink(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!isPlainClick(event)) return;
  const url = new URL(href, window.location.href);
  const id = url.hash.slice(1);
  if (url.pathname !== window.location.pathname || !id || !document.getElementById(id)) return;

  event.preventDefault();
  goToStoreSection(href);
}
