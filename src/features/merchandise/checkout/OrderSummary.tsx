"use client";

import { useMemo } from "react";
import { getProductPhotos } from "@/data/merchandise/photos";
import { formatPrice, itemCount, variantLabel } from "@/features/merchandise/lib/catalog";
import { CartTotals, DemoStoreNote } from "@/features/merchandise/cart/CartTotals";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { PANEL } from "@/features/merchandise/ui/styles";
import { cartSubtotal, resolveCartLines, useCartStore } from "@/stores/cartStore";
import { useShopUi } from "@/stores/shopUiStore";
import { cn } from "@/lib/utils";

/**
 * What's being ordered: each line with its quantity, then the totals. "Edit
 * bag" opens the bag drawer, where quantities change.
 */
export function OrderSummary({ className, headingId = "order-summary-title" }: { className?: string; headingId?: string }) {
  const lines = useCartStore((state) => state.lines);
  const openCart = useShopUi((state) => state.openCart);
  const items = useMemo(() => resolveCartLines(lines), [lines]);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <section aria-labelledby={headingId} className={cn(PANEL, "p-6 sm:p-7", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 id={headingId} className="font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-fg">
            Order summary
          </h2>
          <p className="tabular mt-1 text-[0.82rem] text-muted">{itemCount(count)}</p>
        </div>
        <button
          type="button"
          onClick={() => openCart()}
          className="rounded-full! text-[0.82rem] text-muted underline decoration-tint/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-orange"
        >
          Edit bag
        </button>
      </div>

      <ul className="mt-6 divide-y divide-tint/[0.07]">
        {items.map(({ line, product, color, lineTotal }) => (
          <li key={line.key} className="flex items-center gap-4 py-4 first:pt-0">
            <div className="relative shrink-0">
              <MerchImage
                photo={getProductPhotos(product, line.colorId).main}
                placeholder="xs"
                sizes="56px"
                className="aspect-[4/5] w-14 rounded-xl"
              />
              <span className="tabular absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-fg px-1 font-display text-[0.62rem] font-bold text-void">
                <span className="sr-only">Quantity </span>
                {line.quantity}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[0.92rem] font-semibold text-fg">{product.shortName}</p>
              <p className="mt-0.5 truncate text-[0.78rem] text-muted">{variantLabel(color.name, line.size)}</p>
            </div>
            <p className="tabular shrink-0 font-display text-[0.92rem] font-semibold text-fg">{formatPrice(lineTotal)}</p>
          </li>
        ))}
      </ul>

      <CartTotals subtotal={cartSubtotal(lines)} className="mt-5 border-t border-tint/[0.08] pt-5" />
      <DemoStoreNote className="mt-5" />
    </section>
  );
}
