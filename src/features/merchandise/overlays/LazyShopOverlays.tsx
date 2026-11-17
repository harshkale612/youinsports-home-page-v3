"use client";

import dynamic from "next/dynamic";

/**
 * The bag drawer, quick view and the store's live region. Client-only and
 * loaded after the page is interactive, so pages that never open the bag
 * don't wait for it. Mounted by whichever bar the page has: the site bar
 * (`ShopNavControls`) or the store's own header.
 */
export const LazyShopOverlays = dynamic(
  () => import("@/features/merchandise/overlays/ShopOverlays").then((mod) => mod.ShopOverlays),
  { ssr: false },
);
