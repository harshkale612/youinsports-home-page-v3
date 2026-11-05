"use client";

import { useState, type RefObject } from "react";
import { Ruler } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { SIZE_CHARTS } from "@/data/merchandise/products";
import { categoryLabel, formatPrice } from "@/features/merchandise/lib/catalog";
import type { Purchase } from "@/features/merchandise/hooks/usePurchase";
import { Button } from "@/components/ui/Button";
import { LogoLabel } from "@/features/merchandise/ui/LogoLabel";
import { ColorPicker, QuantityStepper, SizePicker } from "@/features/merchandise/ui/VariantPickers";
import { WishlistButton } from "@/features/merchandise/ui/WishlistButton";
import { TYPE } from "@/features/merchandise/ui/styles";
import { ProductDetails } from "@/features/merchandise/product/ProductDetails";
import { SizeGuideDialog } from "@/features/merchandise/product/SizeGuideDialog";
import { cn } from "@/lib/utils";

const BADGE_TONE = { New: "text-orange-strong", Essential: "text-accent-strong" } as const;

/**
 * Everything to the right of the photos: name, price, the choices, the add
 * and save buttons, then the details. Stays in view on desktop while the
 * gallery scrolls past.
 */
export function PurchasePanel({
  product,
  purchase,
  sizeFieldRef,
  addButtonRef,
  className,
}: {
  product: Product;
  purchase: Purchase;
  sizeFieldRef: RefObject<HTMLDivElement | null>;
  addButtonRef: RefObject<HTMLButtonElement | null>;
  className?: string;
}) {
  const [guideOpen, setGuideOpen] = useState(false);
  const chart = product.sizeChart ? SIZE_CHARTS[product.sizeChart] : null;

  return (
    <div className={cn("min-w-0 lg:sticky lg:top-28 lg:self-start", className)}>
      <div className="flex flex-wrap items-center gap-3">
        <p className={TYPE.label}>{categoryLabel(product.category)}</p>
        {product.badge && (
          <span
            className={cn(
              "rounded-full border border-tint/10 bg-pill px-2.5 py-1 font-display text-[0.56rem] font-semibold tracking-[0.2em] uppercase",
              BADGE_TONE[product.badge],
            )}
          >
            {product.badge}
          </span>
        )}
      </div>

      <h1 className="mt-4 text-[clamp(2.1rem,4vw,3.4rem)] font-display leading-[0.98] font-bold tracking-[-0.035em] text-balance text-fg">
        <span className="mb-2 block text-[0.72rem] leading-none font-semibold tracking-[0.26em] text-muted uppercase">
          YouInSports
        </span>
        {product.shortName}
      </h1>

      <p className={cn(TYPE.price, "mt-5 text-[1.6rem]")}>{formatPrice(product.price)}</p>
      <p className="mt-5 max-w-[48ch] text-pretty text-[0.98rem] leading-relaxed text-muted">{product.description}</p>

      <div className="mt-8 space-y-7 border-t border-tint/[0.08] pt-8">
        <ColorPicker colors={product.colors} value={purchase.colorId} onChange={purchase.setColorId} />

        {purchase.needsSize && product.sizes && (
          <div ref={sizeFieldRef}>
            <SizePicker
              sizes={product.sizes}
              value={purchase.size}
              onChange={purchase.setSize}
              error={purchase.sizeError}
              action={
                chart && (
                  <button
                    type="button"
                    onClick={() => setGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full! text-[0.8rem] text-muted underline decoration-tint/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-orange"
                  >
                    <Ruler aria-hidden className="size-3.5" />
                    Size guide
                  </button>
                )
              }
            />
          </div>
        )}

        <div className="flex items-center gap-4">
          <span className={TYPE.label}>Quantity</span>
          <QuantityStepper
            value={purchase.quantity}
            onChange={purchase.setQuantity}
            label={`Quantity, ${product.shortName}`}
          />
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <Button ref={addButtonRef} size="lg" className="h-[3.25rem] flex-1" onClick={() => purchase.submit("product")}>
          Add to bag
        </Button>
        <WishlistButton
          product={product}
          colorId={purchase.colorId}
          source="product"
          withLabel
          className="h-[3.25rem] shrink-0"
        />
      </div>
      <p className="mt-3 text-[0.76rem] text-faint">
        Demo store — adding to your bag doesn&apos;t place an order.
      </p>

      <ProductDetails product={product} className="mt-10" />

      <div className="mt-8 flex items-center gap-3">
        <LogoLabel size="sm" decorative />
        <p className="text-[0.82rem] text-muted">Official YouInSports merchandise</p>
      </div>

      {chart && <SizeGuideDialog open={guideOpen} onClose={() => setGuideOpen(false)} product={product} chart={chart} />}
    </div>
  );
}
