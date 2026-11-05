"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Colorway, Product } from "@/types/merchandise";
import { MAX_LINE_QUANTITY, getColor, getProduct } from "@/data/merchandise/products";
import { cartLineKey } from "@/features/merchandise/lib/catalog";
import { CART_STORAGE_KEY, shopStorage } from "@/stores/shopStorage";

/**
 * The shopping bag.
 *
 * Lines hold ids and quantities only — never prices or names — so the bag
 * always shows what the catalogue says today. Saved lines are checked against
 * the catalogue when they load, and any that no longer match a product,
 * colour or size are dropped rather than shown wrong.
 *
 * Persisted to localStorage (there is no account system yet). Hydration is
 * manual (`skipHydration`) so the server render and the first client render
 * agree; see `hydrateShopStores` in `shopHydration.ts`.
 */

export type AddToCartInput = {
  slug: string;
  colorId: string;
  size: string | null;
  quantity?: number;
};

export type AddToCartResult = {
  key: string;
  /** The line's quantity after the add. */
  quantity: number;
  /** True when the line was already at the per-line limit, so less was added. */
  capped: boolean;
};

type CartState = {
  lines: CartLine[];
  add: (input: AddToCartInput) => AddToCartResult;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

type PersistedCart = Pick<CartState, "lines">;

function clampQuantity(quantity: number) {
  return Math.min(MAX_LINE_QUANTITY, Math.max(1, Math.round(quantity) || 1));
}

/** A saved line, if it still describes a real variant; null otherwise. */
function sanitizeLine(value: unknown): CartLine | null {
  if (!value || typeof value !== "object") return null;
  const line = value as Partial<CartLine>;
  if (typeof line.slug !== "string" || typeof line.colorId !== "string") return null;

  const product = getProduct(line.slug);
  if (!product || !product.colors.some((color) => color.id === line.colorId)) return null;

  const size = typeof line.size === "string" ? line.size : null;
  if (product.sizes ? !size || !product.sizes.includes(size) : size !== null) return null;

  return {
    key: cartLineKey(product.slug, line.colorId, size),
    slug: product.slug,
    colorId: line.colorId,
    size,
    quantity: clampQuantity(Number(line.quantity)),
    addedAt: typeof line.addedAt === "number" ? line.addedAt : 0,
  };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],

      add({ slug, colorId, size, quantity = 1 }) {
        const key = cartLineKey(slug, colorId, size);
        const existing = get().lines.find((line) => line.key === key);
        const wanted = (existing?.quantity ?? 0) + Math.max(1, Math.round(quantity));
        const next = Math.min(MAX_LINE_QUANTITY, wanted);

        set((state) => ({
          lines: existing
            ? state.lines.map((line) => (line.key === key ? { ...line, quantity: next } : line))
            : [{ key, slug, colorId, size, quantity: next, addedAt: Date.now() }, ...state.lines],
        }));

        return { key, quantity: next, capped: wanted > MAX_LINE_QUANTITY };
      },

      setQuantity(key, quantity) {
        set((state) => ({
          lines: state.lines.map((line) =>
            line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line,
          ),
        }));
      },

      remove(key) {
        set((state) => ({ lines: state.lines.filter((line) => line.key !== key) }));
      },

      clear() {
        set({ lines: [] });
      },
    }),
    {
      name: CART_STORAGE_KEY,
      version: 1,
      storage: shopStorage<PersistedCart>(),
      skipHydration: true,
      partialize: (state) => ({ lines: state.lines }),
      merge(persisted, current) {
        const saved = (persisted as Partial<PersistedCart> | undefined)?.lines;
        const lines: CartLine[] = [];
        for (const raw of Array.isArray(saved) ? saved : []) {
          const line = sanitizeLine(raw);
          if (line && !lines.some((l) => l.key === line.key)) lines.push(line);
        }
        return { ...current, lines };
      },
    },
  ),
);

export type ResolvedCartLine = {
  line: CartLine;
  product: Product;
  color: Colorway;
  lineTotal: number;
};

/** Lines joined with their product, colour and price, for display. */
export function resolveCartLines(lines: readonly CartLine[]): ResolvedCartLine[] {
  const resolved: ResolvedCartLine[] = [];
  for (const line of lines) {
    const product = getProduct(line.slug);
    if (!product) continue;
    resolved.push({
      line,
      product,
      color: getColor(product, line.colorId),
      lineTotal: product.price * line.quantity,
    });
  }
  return resolved;
}

export function cartSubtotal(lines: readonly CartLine[]) {
  return lines.reduce((sum, line) => sum + (getProduct(line.slug)?.price ?? 0) * line.quantity, 0);
}

/** Total pieces in the bag (two of one shirt counts as two). */
export function useCartCount() {
  return useCartStore((state) => state.lines.reduce((sum, line) => sum + line.quantity, 0));
}

export function useCartSubtotal() {
  return useCartStore((state) => cartSubtotal(state.lines));
}
