"use client";

import { useState, type RefObject } from "react";
import type { Product } from "@/types/merchandise";
import { getColor } from "@/data/merchandise/products";
import { useAddToCart } from "@/features/merchandise/hooks/useShopActions";

export const SIZE_REQUIRED_MESSAGE = "Please select a size.";

/**
 * The choices behind an "Add to bag" button — colour, size, quantity — and
 * the add itself, shared by the product page, quick view and the wishlist so
 * they all validate the same way.
 *
 * Colour starts on the first colourway (or the one passed in). Size starts
 * empty on purpose: a guessed size is a wrong order waiting to happen, so a
 * product with sizes can't be added until one is chosen. When that's tried,
 * `sizeError` is set and focus moves into the size choices (the element
 * behind `sizeFieldRef`, which the caller owns and puts around its
 * SizePicker); picking a size clears it. Products without sizes skip all of
 * that.
 */
export function usePurchase(
  product: Product,
  {
    initialColorId,
    sizeFieldRef,
  }: { initialColorId?: string | null; sizeFieldRef?: RefObject<HTMLElement | null> } = {},
) {
  const [colorId, setColorId] = useState(() => getColor(product, initialColorId).id);
  const [size, setSizeState] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState<string | null>(null);
  const addToCart = useAddToCart();
  const needsSize = Boolean(product.sizes?.length);

  function setSize(next: string) {
    setSizeState(next);
    setSizeError(null);
  }

  /** Adds to the bag; returns false (and flags the size) when a size is still needed. */
  function submit(source: string, options?: { openBag?: boolean }) {
    if (needsSize && !size) {
      setSizeError(SIZE_REQUIRED_MESSAGE);
      const field = sizeFieldRef?.current;
      field?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      field?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
      return false;
    }
    addToCart(product, { colorId, size: needsSize ? size : null, quantity, source, openBag: options?.openBag });
    return true;
  }

  return {
    colorId,
    setColorId,
    color: getColor(product, colorId),
    size,
    setSize,
    quantity,
    setQuantity,
    needsSize,
    sizeError,
    submit,
  };
}

export type Purchase = ReturnType<typeof usePurchase>;
