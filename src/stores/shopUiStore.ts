"use client";

import { create } from "zustand";

/**
 * The store's transient UI: which overlay is open, what was just added, and
 * the message screen readers should hear next. Not persisted.
 */

type ShopUiState = {
  cartOpen: boolean;
  /** The product shown in the quick-view dialog, by slug. */
  quickViewSlug: string | null;
  /** The bag line added most recently, so the drawer can mark it. */
  lastAddedKey: string | null;
  /** Read out by the polite live region; `id` lets the same words repeat. */
  announcement: { id: number; message: string };

  openCart: (lastAddedKey?: string | null) => void;
  closeCart: () => void;
  openQuickView: (slug: string) => void;
  closeQuickView: () => void;
  announce: (message: string) => void;
};

export const useShopUi = create<ShopUiState>()((set) => ({
  cartOpen: false,
  quickViewSlug: null,
  lastAddedKey: null,
  announcement: { id: 0, message: "" },

  // Opening the bag closes quick view: only one dialog at a time.
  openCart: (lastAddedKey = null) => set({ cartOpen: true, quickViewSlug: null, lastAddedKey }),
  closeCart: () => set({ cartOpen: false }),
  openQuickView: (slug) => set({ quickViewSlug: slug, cartOpen: false }),
  closeQuickView: () => set({ quickViewSlug: null }),
  announce: (message) => set((state) => ({ announcement: { id: state.announcement.id + 1, message } })),
}));
