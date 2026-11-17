"use client";

import { useEffect, useRef } from "react";
import { MotionConfig } from "motion/react";
import type { Product } from "@/types/merchandise";
import { getProduct } from "@/data/merchandise/products";
import { Container } from "@/components/ui/Primitives";
import { categoryLabel } from "@/features/merchandise/lib/catalog";
import { STORE_PATH, categoryPath } from "@/features/merchandise/lib/routes";
import { usePurchase } from "@/features/merchandise/hooks/usePurchase";
import { StoreHeader } from "@/features/merchandise/nav/StoreHeader";
import { Breadcrumbs } from "@/features/merchandise/ui/Breadcrumbs";
import { ProductGallery } from "@/features/merchandise/product/ProductGallery";
import { PurchasePanel } from "@/features/merchandise/product/PurchasePanel";
import { RelatedProducts } from "@/features/merchandise/product/RelatedProducts";
import { StickyAddBar } from "@/features/merchandise/product/StickyAddBar";
import { trackEvent } from "@/lib/analytics";

/**
 * A product page: photographs on the left, the purchase panel on the right
 * (stacked on phones), then four related pieces.
 *
 * The colour, size and quantity live here, above the gallery and the
 * panel, because the gallery follows the chosen colour and the phone's
 * sticky add bar shares the panel's choices.
 */
export function ProductExperience({ slug }: { slug: string }) {
  const product = getProduct(slug);
  // The route only renders known slugs; this keeps the types honest.
  if (!product) return null;
  return <ProductView product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const sizeFieldRef = useRef<HTMLDivElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const purchase = usePurchase(product, { sizeFieldRef });

  useEffect(() => {
    trackEvent("merch_product_viewed", { slug: product.slug, from: "page" });
  }, [product.slug]);

  return (
    <MotionConfig reducedMotion="user">
      <StoreHeader />

      <main data-store className="relative overflow-x-clip pt-5 md:pt-7">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Merchandise", href: STORE_PATH },
              { label: categoryLabel(product.category), href: categoryPath(product.category) },
              { label: product.shortName },
            ]}
          />

          <div className="mt-5 grid gap-10 md:mt-7 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Keyed by colour: a new colour starts the gallery from its cover. */}
            <ProductGallery
              key={purchase.colorId}
              product={product}
              colorId={purchase.colorId}
              className="lg:col-span-7"
            />
            <PurchasePanel
              product={product}
              purchase={purchase}
              sizeFieldRef={sizeFieldRef}
              addButtonRef={addButtonRef}
              className="lg:col-span-5"
            />
          </div>
        </Container>

        <RelatedProducts product={product} />
        <StickyAddBar product={product} purchase={purchase} watchRef={addButtonRef} />
      </main>
    </MotionConfig>
  );
}
