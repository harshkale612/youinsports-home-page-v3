"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { getProductGallery } from "@/data/merchandise/photos";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { ICON_BUTTON } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/** How far a finger has to travel across the photo to turn it. */
const SWIPE_PX = 40;

/**
 * The product's photographs: one large frame, with the thumbnails in a
 * column beside it on desktop and in a row beneath it below that. Photos
 * crossfade; the arrows, the arrow keys (while focus is in the gallery) and
 * a swipe on touch screens step through them. Mounted per colour, so picking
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
  const swipeFrom = useRef<number | null>(null);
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
      className={cn("min-w-0 lg:flex lg:flex-row-reverse lg:items-start lg:gap-4", className)}
    >
      <div
        className="relative min-w-0 lg:flex-1"
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") swipeFrom.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const from = swipeFrom.current;
          swipeFrom.current = null;
          if (from === null || count < 2) return;
          const dx = event.clientX - from;
          if (Math.abs(dx) >= SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
        }}
        onPointerCancel={() => {
          swipeFrom.current = null;
        }}
      >
        <div className="relative aspect-[4/5] touch-pan-y overflow-hidden bg-[var(--store-photo)]">
          <AnimatePresence initial={false}>
            <motion.div
              key={`${index}-${current.label}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <MerchImage
                photo={current}
                placeholder="lg"
                ratio="4:5"
                priority={index === 0}
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="h-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {count > 1 && (
          <>
            <p className="tabular pointer-events-none absolute bottom-4 left-4 rounded-[4px] bg-[#f7f7f5]/90 px-2.5 py-1.5 font-display text-[0.68rem] font-semibold tracking-[0.14em] text-[#17191c] backdrop-blur-md">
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
        <ul
          className="mt-3 grid grid-cols-4 gap-2 sm:gap-3 lg:mt-0 lg:flex lg:w-[4.5rem] lg:shrink-0 lg:flex-col xl:w-20"
          aria-label="Choose a photo"
        >
          {photos.map((photo, i) => {
            const active = i === index;
            return (
              <li key={`${i}-${photo.label}`}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${photo.label.toLowerCase()} photo`}
                  aria-pressed={active}
                  className="group block w-full rounded-[2px]! text-left"
                >
                  <MerchImage
                    photo={photo}
                    placeholder="xs"
                    // The first thumbnail shares the cover's file. Loaded eagerly
                    // (not lazily) so Next's LCP check doesn't flag the cover,
                    // but at normal priority so no stray preload is emitted.
                    eager={i === 0}
                    sizes="(min-width: 1024px) 80px, 22vw"
                    className={cn(
                      "aspect-[4/5] transition-[opacity,box-shadow] duration-300",
                      active
                        ? "shadow-[0_0_0_1.5px_var(--color-text)]"
                        : "opacity-60 group-hover:opacity-100",
                    )}
                  />
                  <span
                    className={cn(
                      "mt-1.5 block truncate font-display text-[0.58rem] font-semibold tracking-[0.14em] uppercase transition-colors lg:sr-only",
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
