"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Primitives";
import {
  CONTACT_PATH,
  RETURNS_PATH,
  SHIPPING_PATH,
  STORE_NAV,
  WISHLIST_PATH,
} from "@/features/merchandise/lib/routes";
import { handleStoreLink } from "@/features/merchandise/lib/scroll";
import { LogoMark } from "@/features/merchandise/ui/LogoLabel";
import { TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * Only links that exist. There are no official social accounts on record
 * yet, so none are shown; add them here when there are.
 */
const GROUPS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      ...STORE_NAV.filter((link) => link.label !== "Collection").map(({ label, href }) => ({ label, href })),
      { label: "Saved items", href: WISHLIST_PATH },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping", href: SHIPPING_PATH },
      { label: "Returns", href: RETURNS_PATH },
      { label: "Contact", href: CONTACT_PATH },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "YouInSports",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Foundation", href: "/foundation" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

/**
 * The store's footer, in deep Midnight Navy in both themes: the official
 * logo on its plate, four short columns of links, and the line that says
 * plainly that the store is a demo.
 */
export function StoreFooter() {
  return (
    <footer className="surface-navy surface-footer relative z-10">
      <Container className="pt-16 pb-10 md:pt-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="YouInSports home" className="inline-block rounded-[4px]!">
              <LogoMark ground="plate" decorative imageClassName="h-11" className="px-2.5 py-2" />
            </Link>
            <p className="mt-6 max-w-[30ch] text-[0.92rem] leading-relaxed text-muted">
              Official YouInSports merchandise, for everyone who lives and breathes sport.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className={cn(TYPE.label, "text-muted")}>{group.title}</h2>
                <ul className="mt-4 grid gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={(event) => handleStoreLink(event, link.href)}
                        className="rounded-[2px]! text-[0.9rem] text-fg/85 transition-colors duration-200 hover:text-fg hover:underline hover:decoration-orange hover:underline-offset-4"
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

        <div className="mt-16 flex flex-col gap-2 border-t border-tint/10 pt-6 text-[0.78rem] text-faint sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <p>&copy; {new Date().getFullYear()} YouInSports. All rights reserved.</p>
          <p>Demo store: prices are illustrative and no orders are taken yet.</p>
        </div>
      </Container>
    </footer>
  );
}
