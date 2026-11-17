/**
 * The site's main sections, in order. The site bar (`SiteNav`) shows them on
 * every page; the merchandise store, which has its own bar, shows them in a
 * slim row above it. Add a page here and both pick it up.
 */
export const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Merchandise", href: "/merchandise" },
  { label: "YouInSports Foundation", href: "/foundation" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

/** Whether `href` is the section `pathname` belongs to. */
export function isSectionActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
