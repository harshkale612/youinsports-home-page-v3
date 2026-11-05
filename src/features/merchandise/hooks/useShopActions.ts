"use client";

import { useCallback } from "react";
import type { Product } from "@/types/merchandise";
import { MAX_LINE_QUANTITY, getColor } from "@/data/merchandise/products";
import { variantLabel } from "@/features/merchandise/lib/catalog";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { useShopUi } from "@/stores/shopUiStore";
import { trackEvent } from "@/lib/analytics";

/**
 * Adds a variant to the bag the same way everywhere: the line is added (or
 * its quantity raised), screen readers hear what happened, and the bag opens
 * on the new line. Callers validate the size first.
 */
export function useAddToCart() {
  const add = useCartStore((state) => state.add);
  const openCart = useShopUi((state) => state.openCart);
  const announce = useShopUi((state) => state.announce);

  return useCallback(
    (
      product: Product,
      options: { colorId: string; size: string | null; quantity?: number; source: string; openBag?: boolean },
    ) => {
      const { colorId, size, quantity = 1, source, openBag = true } = options;
      const result = add({ slug: product.slug, colorId, size, quantity });
      const variant = variantLabel(getColor(product, colorId).name, size);

      announce(
        result.capped
          ? `${product.shortName}, ${variant}: your bag holds up to ${MAX_LINE_QUANTITY} of one item.`
          : `Added to bag: ${product.shortName}, ${variant}. ${result.quantity} in your bag.`,
      );
      trackEvent("merch_added_to_cart", { slug: product.slug, colorId, size, quantity, source });
      if (openBag) openCart(result.key);
      return result;
    },
    [add, announce, openCart],
  );
}

/** Saves or unsaves a product, and says so. Returns true when it is now saved. */
export function useToggleWishlist() {
  const toggle = useWishlistStore((state) => state.toggle);
  const announce = useShopUi((state) => state.announce);

  return useCallback(
    (product: Product, colorId: string | null = null, source = "card") => {
      const saved = toggle(product.slug, colorId);
      announce(saved ? `Saved ${product.shortName} to your wishlist.` : `Removed ${product.shortName} from your wishlist.`);
      trackEvent("merch_wishlist_toggled", { slug: product.slug, saved, source });
      return saved;
    },
    [announce, toggle],
  );
}
