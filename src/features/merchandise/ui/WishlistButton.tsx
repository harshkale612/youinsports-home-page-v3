"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "@/types/merchandise";
import { useIsSaved } from "@/stores/wishlistStore";
import { useToggleWishlist } from "@/features/merchandise/hooks/useShopActions";
import { BUTTON, ICON_BUTTON } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

const APPEARANCE = {
  /** Over a product tile: the heart alone, in the page's ink. */
  bare: "relative inline-flex size-10 shrink-0 items-center justify-center rounded-full! text-fg/75 transition-[color,scale] duration-300 hover:text-fg active:scale-90",
  /** A round control with a light ground. */
  icon: ICON_BUTTON,
  /** Beside an "Add to bag" button: the same shape, outlined. */
  outline: cn(BUTTON.base, BUTTON.variant.outline, "h-[3.25rem] px-5 text-[0.7rem] tracking-[0.14em]"),
} as const;

/**
 * The heart. Filled orange once saved, with a small beat as it fills;
 * `aria-pressed` carries the state for screen readers.
 */
export function WishlistButton({
  product,
  colorId = null,
  source = "card",
  appearance = "icon",
  withLabel = false,
  className,
}: {
  product: Product;
  colorId?: string | null;
  source?: string;
  appearance?: keyof typeof APPEARANCE;
  /** Shows "Save" / "Saved" beside the heart (product page). */
  withLabel?: boolean;
  className?: string;
}) {
  const saved = useIsSaved(product.slug);
  const toggle = useToggleWishlist();

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.shortName} from wishlist` : `Save ${product.shortName} to wishlist`}
      onClick={(event) => {
        // Cards are links underneath: the heart must never navigate.
        event.preventDefault();
        event.stopPropagation();
        toggle(product, colorId, source);
      }}
      className={cn(
        APPEARANCE[appearance],
        withLabel && "gap-2.5",
        saved && (appearance === "bare" ? "text-[var(--store-orange)] hover:text-[var(--store-orange)]" : "text-orange-strong"),
        className,
      )}
    >
      <motion.span
        key={saved ? "saved" : "unsaved"}
        initial={saved ? { scale: 0.6 } : false}
        animate={{ scale: [null, 1.22, 1] }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="flex"
      >
        <Heart aria-hidden strokeWidth={1.6} className={cn("size-[1.1rem] transition-colors", saved && "fill-current")} />
      </motion.span>
      {withLabel && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
