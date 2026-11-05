"use client";

import { useSyncExternalStore } from "react";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { CART_STORAGE_KEY, WISHLIST_STORAGE_KEY } from "@/stores/shopStorage";

/**
 * Loads the saved bag and wishlist once per page load, after hydration, and
 * keeps them in step with other tabs.
 *
 * The stores skip automatic hydration, so the server's HTML and the first
 * client render both show an empty bag; this swaps in the saved one right
 * after. Safe to call from any number of components.
 */
let started = false;

export function hydrateShopStores() {
  if (started || typeof window === "undefined") return;
  started = true;

  void useCartStore.persist.rehydrate();
  void useWishlistStore.persist.rehydrate();

  // Another tab changed the bag or the wishlist: follow it.
  window.addEventListener("storage", (event) => {
    if (event.key === CART_STORAGE_KEY) void useCartStore.persist.rehydrate();
    if (event.key === WISHLIST_STORAGE_KEY) void useWishlistStore.persist.rehydrate();
  });
}

function subscribe(onChange: () => void) {
  const offCart = useCartStore.persist.onFinishHydration(onChange);
  const offWishlist = useWishlistStore.persist.onFinishHydration(onChange);
  return () => {
    offCart();
    offWishlist();
  };
}

function hasHydrated() {
  return useCartStore.persist.hasHydrated() && useWishlistStore.persist.hasHydrated();
}

/**
 * False on the server and until the saved bag and wishlist have loaded. Pages
 * whose whole content is the bag or the wishlist wait for it, so they never
 * flash "empty" at someone whose bag is full.
 */
export function useShopHydrated() {
  return useSyncExternalStore(subscribe, hasHydrated, () => false);
}
