"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WishlistItem } from "@/types/merchandise";
import { getProduct } from "@/data/merchandise/products";
import { WISHLIST_STORAGE_KEY, shopStorage } from "@/stores/shopStorage";

/**
 * Saved products. One entry per product, remembering the colour the shopper
 * was looking at. Persisted to localStorage like the bag, and checked against
 * the catalogue on load.
 */

type WishlistState = {
  items: WishlistItem[];
  /** Saves or unsaves; returns true when the product is now saved. */
  toggle: (slug: string, colorId?: string | null) => boolean;
  remove: (slug: string) => void;
  clear: () => void;
};

type PersistedWishlist = Pick<WishlistState, "items">;

function sanitizeItem(value: unknown): WishlistItem | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Partial<WishlistItem>;
  if (typeof item.slug !== "string") return null;
  const product = getProduct(item.slug);
  if (!product) return null;
  const colorId =
    typeof item.colorId === "string" && product.colors.some((color) => color.id === item.colorId)
      ? item.colorId
      : null;
  return { slug: product.slug, colorId, addedAt: typeof item.addedAt === "number" ? item.addedAt : 0 };
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      toggle(slug, colorId = null) {
        const saved = get().items.some((item) => item.slug === slug);
        set((state) => ({
          items: saved
            ? state.items.filter((item) => item.slug !== slug)
            : [{ slug, colorId, addedAt: Date.now() }, ...state.items],
        }));
        return !saved;
      },

      remove(slug) {
        set((state) => ({ items: state.items.filter((item) => item.slug !== slug) }));
      },

      clear() {
        set({ items: [] });
      },
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      version: 1,
      storage: shopStorage<PersistedWishlist>(),
      skipHydration: true,
      partialize: (state) => ({ items: state.items }),
      merge(persisted, current) {
        const saved = (persisted as Partial<PersistedWishlist> | undefined)?.items;
        const items: WishlistItem[] = [];
        for (const raw of Array.isArray(saved) ? saved : []) {
          const item = sanitizeItem(raw);
          if (item && !items.some((i) => i.slug === item.slug)) items.push(item);
        }
        return { ...current, items };
      },
    },
  ),
);

export function useIsSaved(slug: string) {
  return useWishlistStore((state) => state.items.some((item) => item.slug === slug));
}

export function useWishlistCount() {
  return useWishlistStore((state) => state.items.length);
}
