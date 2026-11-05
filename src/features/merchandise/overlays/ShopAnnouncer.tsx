"use client";

import { useShopUi } from "@/stores/shopUiStore";

/**
 * The store's polite live region: "Added to bag…", "Saved to your wishlist…".
 * Each announcement is keyed, so the same words said twice are read twice.
 */
export function ShopAnnouncer() {
  const announcement = useShopUi((state) => state.announcement);
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {announcement.message && <span key={announcement.id}>{announcement.message}</span>}
    </div>
  );
}
