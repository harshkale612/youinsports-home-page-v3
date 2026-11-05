"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { getProduct } from "@/data/merchandise/products";
import { getProductPhotos } from "@/data/merchandise/photos";
import { categoryLabel, formatPrice } from "@/features/merchandise/lib/catalog";
import { productPath } from "@/features/merchandise/lib/routes";
import { usePurchase } from "@/features/merchandise/hooks/usePurchase";
import { Button } from "@/components/ui/Button";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { DialogCloseButton, ShopDialog } from "@/features/merchandise/ui/ShopDialog";
import { ColorPicker, QuantityStepper, SizePicker } from "@/features/merchandise/ui/VariantPickers";
import { WishlistButton } from "@/features/merchandise/ui/WishlistButton";
import { TYPE } from "@/features/merchandise/ui/styles";
import { useShopUi } from "@/stores/shopUiStore";
import { cn } from "@/lib/utils";

/**
 * Quick view: choose colour, size and quantity and add to the bag without
 * leaving the grid. A bottom sheet on phones, a centred panel from tablets
 * up. Adding opens the bag, which closes this.
 */
export function QuickView() {
  const slug = useShopUi((state) => state.quickViewSlug);
  const close = useShopUi((state) => state.closeQuickView);
  const product = slug ? getProduct(slug) : undefined;

  return (
    <ShopDialog
      open={Boolean(product)}
      onDismiss={close}
      labelledBy="quick-view-title"
      variant="modal"
      className="sm:max-w-4xl"
    >
      {/* Keyed so each product starts with fresh choices. */}
      {product && <QuickViewContent key={product.slug} product={product} onClose={close} />}
    </ShopDialog>
  );
}

function QuickViewContent({ product, onClose }: { product: Product; onClose: () => void }) {
  const sizeFieldRef = useRef<HTMLDivElement>(null);
  const purchase = usePurchase(product, { sizeFieldRef });
  const { main } = getProductPhotos(product, purchase.colorId);

  return (
    <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <DialogCloseButton onClick={onClose} label="Close quick view" className="absolute top-4 right-4 z-10" />

      <div className="grid sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="p-4 pb-0 sm:p-6 sm:pr-3">
          <MerchImage
            photo={main}
            placeholder="md"
            sizes="(min-width: 640px) 40vw, 80vw"
            className="mx-auto aspect-[4/5] w-full max-w-[calc(40dvh*0.8)] rounded-2xl sm:aspect-auto sm:h-full sm:min-h-[26rem] sm:max-w-none"
          />
        </div>

        <div className="flex flex-col px-5 pt-6 pb-6 sm:py-8 sm:pr-8 sm:pl-5">
          <p className={TYPE.label}>{categoryLabel(product.category)}</p>
          <h2
            id="quick-view-title"
            className="mt-2 pr-12 font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-fg"
          >
            <span className="block text-[0.7rem] font-semibold tracking-[0.22em] text-muted uppercase">YouInSports</span>
            <span className="mt-1 block">{product.shortName}</span>
          </h2>
          <p className={cn(TYPE.price, "mt-3 text-[1.35rem]")}>{formatPrice(product.price)}</p>
          <p className="mt-3 text-pretty text-[0.92rem] leading-relaxed text-muted">{product.summary}</p>

          <div className="mt-6 space-y-6 border-t border-tint/[0.08] pt-6">
            <ColorPicker colors={product.colors} value={purchase.colorId} onChange={purchase.setColorId} />
            {purchase.needsSize && product.sizes && (
              <div ref={sizeFieldRef}>
                <SizePicker
                  sizes={product.sizes}
                  value={purchase.size}
                  onChange={purchase.setSize}
                  error={purchase.sizeError}
                />
              </div>
            )}
            <div className="flex items-center gap-4">
              <span className={TYPE.label}>Quantity</span>
              <QuantityStepper value={purchase.quantity} onChange={purchase.setQuantity} label={`Quantity, ${product.shortName}`} />
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <Button size="lg" className="flex-1" onClick={() => purchase.submit("quick-view")}>
              Add to bag
            </Button>
            <WishlistButton product={product} colorId={purchase.colorId} source="quick-view" className="size-[3.25rem]" />
          </div>

          <Link
            href={productPath(product.slug)}
            onClick={onClose}
            className="group mt-5 inline-flex items-center gap-2 self-start rounded-full! font-display text-[0.68rem] font-semibold tracking-[0.18em] text-muted uppercase transition-colors hover:text-fg"
          >
            View full details
            <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
