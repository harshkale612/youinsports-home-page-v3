"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "@/types/merchandise";
import { useIsSaved } from "@/stores/wishlistStore";
import { useToggleWishlist } from "@/features/merchandise/hooks/useShopActions";
import { ICON_BUTTON } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * The heart. Orange and filled once saved, with a small beat as it fills;
 * `aria-pressed` carries the state for screen readers.
 */
export function WishlistButton({
  product,
  colorId = null,
  source = "card",
  size = "md",
  withLabel = false,
  className,
}: {
  product: Product;
  colorId?: string | null;
  source?: string;
  size?: "sm" | "md";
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
        ICON_BUTTON,
        size === "sm" && "size-9",
        withLabel && "w-auto gap-2 px-5 font-display text-[0.7rem] font-semibold tracking-[0.14em] uppercase",
        saved ? "border-orange-line text-orange-strong" : "text-fg",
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
        <Heart
          aria-hidden
          strokeWidth={1.75}
          className={cn("size-[1.05rem] transition-colors", saved && "fill-current")}
        />
      </motion.span>
      {withLabel && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
