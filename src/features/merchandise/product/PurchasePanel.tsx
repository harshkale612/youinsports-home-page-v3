"use client";

import { useState, type RefObject } from "react";
import { Ruler } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { SIZE_CHARTS } from "@/data/merchandise/products";
import { categoryLabel, formatPrice } from "@/features/merchandise/lib/catalog";
import type { Purchase } from "@/features/merchandise/hooks/usePurchase";
import { StoreButton } from "@/features/merchandise/ui/StoreButton";
import { ColorPicker, QuantityStepper, SizePicker } from "@/features/merchandise/ui/VariantPickers";
import { WishlistButton } from "@/features/merchandise/ui/WishlistButton";
import { TYPE } from "@/features/merchandise/ui/styles";
import { ProductDetails } from "@/features/merchandise/product/ProductDetails";
import { SizeGuideDialog } from "@/features/merchandise/product/SizeGuideDialog";
import { cn } from "@/lib/utils";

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
    <div className={cn("min-w-0 lg:sticky lg:top-24 lg:self-start lg:pt-2", className)}>
      <p className={cn(TYPE.label, "flex items-center gap-2.5")}>
        {categoryLabel(product.category)}
        {product.badge && (
          <>
            <span aria-hidden className="size-0.5 rounded-full bg-current" />
            <span className={product.badge === "New" ? "text-orange" : "text-muted"}>{product.badge}</span>
          </>
        )}
      </p>

      <h1 className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-display leading-[1.04] font-semibold tracking-[-0.028em] text-balance text-fg">
        <span className="sr-only">YouInSports </span>
        {product.shortName}
      </h1>

      <p className={cn(TYPE.price, "mt-3 text-[1.2rem]")}>{formatPrice(product.price)}</p>
      <p className="mt-5 max-w-[50ch] text-pretty text-[0.98rem] leading-relaxed text-muted">{product.description}</p>

      <div className="mt-8 space-y-7 border-t border-tint/10 pt-7">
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
                    className="inline-flex items-center gap-1.5 rounded-[2px]! text-[0.82rem] text-muted underline decoration-tint/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg"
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
        <StoreButton
          ref={addButtonRef}
          size="lg"
          className="flex-1"
          onClick={() => purchase.submit("product")}
        >
          Add to bag
        </StoreButton>
        <WishlistButton
          product={product}
          colorId={purchase.colorId}
          source="product"
          appearance="outline"
          withLabel
        />
      </div>
      <p className="mt-3 text-[0.78rem] text-faint">Demo store: adding to your bag doesn&apos;t place an order.</p>

      <ProductDetails product={product} className="mt-10" />

      {chart && <SizeGuideDialog open={guideOpen} onClose={() => setGuideOpen(false)} product={product} chart={chart} />}
    </div>
  );
}
