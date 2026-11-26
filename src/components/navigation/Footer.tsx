import Link from "next/link";
import { Container, Wordmark } from "@/components/ui/Primitives";
import {
  RETURNS_PATH,
  SHIPPING_PATH,
  SHOP_ALL_PATH,
  categoryPath,
} from "@/features/merchandise/lib/routes";

const GROUPS = [
  {
    title: "Shop",
    links: [
      { label: "Shop all", href: SHOP_ALL_PATH },
      { label: "T-Shirts", href: categoryPath("t-shirts") },
      { label: "Hoodies", href: categoryPath("hoodies") },
      { label: "Accessories", href: categoryPath("accessories") },
      { label: "Shipping information", href: SHIPPING_PATH },
      { label: "Returns & refunds", href: RETURNS_PATH },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Athletes", href: "/#athletes" },
      { label: "Sports", href: "/#sports" },
      { label: "Rankings", href: "/#rankings" },
      { label: "Opportunities", href: "/#opportunities" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "About", href: "/about" },
      { label: "Foundation", href: "/foundation" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/**
 * The site footer. Follows the theme: it starts in the page colour, so the
 * horizon planets on the About and coming-soon pages run into it without a
 * seam, and deepens toward the bottom of the page.
 */
export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-[image:var(--footer-bg)] py-14">
      <span aria-hidden className="rule-brand absolute inset-x-0 top-0" />
      {/* The globe's orange sunrise, echoed once more at the very bottom. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -bottom-72 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(240_107_40/0.14),transparent_65%)]"
      />
      <Container className="relative">
        {/* Four link groups only sit beside the blurb from `lg`; below that
            the blurb leads and the groups get the full width. */}
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-xs">
            <p className="font-display text-sm font-bold tracking-[0.22em] uppercase">
              <Wordmark />
            </p>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">
              A global stage for athletes to build their identity, improve their game and
              discover what&apos;s next.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-9 sm:grid-cols-4 md:gap-x-14 xl:gap-x-16" aria-label="Footer">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="font-display text-[0.58rem] font-semibold tracking-[0.22em] text-[var(--footer-heading)] uppercase">
                  {group.title}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.86rem] text-muted transition-colors hover:text-orange-strong"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-tint/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.76rem] text-faint">
            &copy; {new Date().getFullYear()} YouInSports. All rights reserved.
          </p>
          <p className="text-[0.76rem] text-faint">
            Athlete data shown across this site is illustrative demo data.
          </p>
        </div>
      </Container>
    </footer>
  );
}
