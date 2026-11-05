"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { getProductGallery } from "@/data/merchandise/photos";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { ICON_BUTTON } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * The product's photographs: one large frame, arrows and a counter on it,
 * and a row of thumbnails below. Photos crossfade; the arrow keys step
 * through them while focus is in the gallery. Mounted per colour, so picking
 * a colour starts again from its cover.
 */
export function ProductGallery({
  product,
  colorId,
  className,
}: {
  product: Product;
  colorId: string;
  className?: string;
}) {
  const photos = getProductGallery(product, colorId);
  const [index, setIndex] = useState(0);
  const count = photos.length;
  const current = photos[index];

  function go(next: number) {
    setIndex((next + count) % count);
  }

  return (
    <section
      aria-label={`${product.shortName} photos`}
      onKeyDown={(event) => {
        if (count < 2) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(index + 1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(index - 1);
        }
      }}
      className={cn("min-w-0", className)}
    >
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <AnimatePresence initial={false}>
            <motion.div
              key={`${index}-${current.label}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <MerchImage
                photo={current}
                placeholder="lg"
                ratio="4:5"
                priority={index === 0}
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="h-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {count > 1 && (
          <>
            <p className="tabular pointer-events-none absolute bottom-4 left-4 rounded-full border border-tint/10 bg-pill px-3 py-1.5 font-display text-[0.66rem] font-semibold tracking-[0.16em] text-fg shadow-[var(--shadow-float)] backdrop-blur-md">
              <span aria-hidden>
                {index + 1} / {count}
              </span>
              <span className="sr-only" aria-live="polite">
                Photo {index + 1} of {count}: {current.label}
              </span>
            </p>
            <div className="absolute right-4 bottom-4 flex gap-2">
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous photo" className={ICON_BUTTON}>
                <ChevronLeft aria-hidden className="size-4" />
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next photo" className={ICON_BUTTON}>
                <ChevronRight aria-hidden className="size-4" />
              </button>
            </div>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:gap-4" aria-label="Choose a photo">
          {photos.map((photo, i) => {
            const active = i === index;
            return (
              <li key={`${i}-${photo.label}`}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${photo.label.toLowerCase()} photo`}
                  aria-pressed={active}
                  className="group block w-full rounded-xl! text-left"
                >
                  <MerchImage
                    photo={photo}
                    placeholder="xs"
                    // The first thumbnail shares the cover's file; loading it
                    // the same way keeps Next's LCP check from flagging the cover.
                    priority={i === 0}
                    sizes="(min-width: 1024px) 12vw, 22vw"
                    className={cn(
                      "aspect-[4/5] rounded-xl ring-offset-2 ring-offset-void transition-[opacity,box-shadow] duration-300",
                      active ? "ring-2 ring-accent" : "opacity-70 group-hover:opacity-100",
                    )}
                  />
                  <span
                    className={cn(
                      "mt-2 block font-display text-[0.6rem] font-semibold tracking-[0.18em] uppercase transition-colors",
                      active ? "text-fg" : "text-faint group-hover:text-muted",
                    )}
                  >
                    {photo.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
