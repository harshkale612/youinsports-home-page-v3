"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SITE_LINKS, STORE_NAV, WISHLIST_PATH } from "@/features/merchandise/lib/routes";
import { handleStoreLink } from "@/features/merchandise/lib/scroll";
import { DialogCloseButton, ShopDialog } from "@/features/merchandise/ui/ShopDialog";
import { LogoMark } from "@/features/merchandise/ui/LogoLabel";
import { EASE, TYPE } from "@/features/merchandise/ui/styles";
import { useCartCount } from "@/stores/cartStore";
import { useWishlistCount } from "@/stores/wishlistStore";
import { trackEvent } from "@/lib/analytics";

/**
 * The store's menu, a drawer from the right: the departments (which the bar
 * shows inline from `lg`), saved items and the bag, then the rest of the
 * YouInSports site and the theme switch. A native modal dialog, so focus is
 * held inside it and Escape closes it.
 */
export function StoreMenu({
  open,
  onClose,
  onOpenBag,
}: {
  open: boolean;
  onClose: () => void;
  onOpenBag: () => void;
}) {
  return (
    <ShopDialog open={open} onDismiss={onClose} labelledBy="store-menu-title" variant="drawer">
      <MenuPanel onClose={onClose} onOpenBag={onOpenBag} />
    </ShopDialog>
  );
}

function MenuPanel({ onClose, onOpenBag }: { onClose: () => void; onOpenBag: () => void }) {
  const pathname = usePathname();
  const cartCount = useCartCount();
  const savedCount = useWishlistCount();

  return (
    <>
      <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-tint/10 pr-3 pl-5 lg:h-16">
        <Link href="/" onClick={onClose} aria-label="YouInSports home" className="rounded-[4px]!">
          <LogoMark decorative imageClassName="h-[1.85rem]" />
        </Link>
        <h2 id="store-menu-title" className="sr-only">
          Menu
        </h2>
        <DialogCloseButton onClick={onClose} label="Close menu" />
      </header>

      <nav aria-label="Menu" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-6 pb-8">
        <p className={TYPE.label}>Shop</p>
        <ul className="mt-2">
          {STORE_NAV.map((link, i) => (
            <motion.li
              key={link.label}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.08 + i * 0.035 }}
            >
              <Link
                href={link.href}
                onClick={(event) => {
                  trackEvent("merch_cta_clicked", { target: link.label, from: "menu" });
                  handleStoreLink(event, link.href);
                  onClose();
                }}
                className="block rounded-[2px]! py-2 font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] text-fg transition-colors hover:text-muted"
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>

        <ul className="mt-6 grid gap-1 border-t border-tint/10 pt-5">
          <li>
            <Link
              href={WISHLIST_PATH}
              onClick={onClose}
              aria-current={pathname === WISHLIST_PATH ? "page" : undefined}
              className="flex items-center justify-between rounded-[2px]! py-2.5 text-[0.98rem] text-fg"
            >
              <span className="flex items-center gap-3">
                <Heart aria-hidden className="size-[1.1rem]" strokeWidth={1.7} />
                Saved items
              </span>
              {savedCount > 0 && <span className="tabular text-[0.85rem] text-muted">{savedCount}</span>}
            </Link>
          </li>
          <li>
            <button
              type="button"
              onClick={onOpenBag}
              className="flex w-full items-center justify-between rounded-[2px]! py-2.5 text-left text-[0.98rem] text-fg"
            >
              <span className="flex items-center gap-3">
                <ShoppingBag aria-hidden className="size-[1.1rem]" strokeWidth={1.7} />
                Bag
              </span>
              {cartCount > 0 && <span className="tabular text-[0.85rem] text-muted">{cartCount}</span>}
            </button>
          </li>
        </ul>

        <p className={`${TYPE.label} mt-8`}>YouInSports</p>
        <ul className="mt-2">
          {SITE_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className="group/site flex items-center justify-between rounded-[2px]! py-2 text-[0.95rem] text-muted transition-colors hover:text-fg"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 opacity-0 transition-opacity duration-200 group-hover/site:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="flex shrink-0 items-center justify-between border-t border-tint/10 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
        <span className="text-[0.9rem] text-muted">Appearance</span>
        <ThemeToggle tooltipAlign="end" />
      </footer>
    </>
  );
}
