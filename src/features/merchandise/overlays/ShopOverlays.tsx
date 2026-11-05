"use client";

import { CartDrawer } from "@/features/merchandise/overlays/CartDrawer";
import { QuickView } from "@/features/merchandise/overlays/QuickView";
import { ShopAnnouncer } from "@/features/merchandise/overlays/ShopAnnouncer";

/**
 * Everything the store floats over a page, mounted once by the site bar so
 * any page can open the bag or a quick view.
 */
export function ShopOverlays() {
  return (
    <>
      <CartDrawer />
      <QuickView />
      <ShopAnnouncer />
    </>
  );
}
