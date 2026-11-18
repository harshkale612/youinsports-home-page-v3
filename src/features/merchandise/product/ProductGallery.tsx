"use client";

import type { Product } from "@/types/merchandise";
import { getColor } from "@/data/merchandise/products";
import { ProductArt } from "@/features/merchandise/ui/ProductArt";
import { cn } from "@/lib/utils";

/**
 * The product's tile, large and in solid colour, in the chosen colourway,
 * with a small tile for each colourway beneath it. Picking one changes the
 * colour for the whole page (the purchase panel's picker follows, and vice
 * versa), and the big tile eases into the new colour. The arrow keys step
 * through the colours while focus is in the row.
 */
export function ProductGallery({
  product,
  colorId,
  onColorChange,
  className,
}: {
  product: Product;
  colorId: string;
  onColorChange: (colorId: string) => void;
  className?: string;
}) {
  const color = getColor(product, colorId);
  const count = product.colors.length;

  function step(by: number) {
    const i = product.colors.findIndex((c) => c.id === color.id);
    onColorChange(product.colors[(i + by + count) % count].id);
  }

  return (
    <section aria-label={`${product.shortName} in ${color.name}`} className={cn("min-w-0", className)}>
      <ProductArt
        product={product}
        colorId={color.id}
        tone="solid"
        showColor
        className="aspect-[4/5] w-full lg:aspect-[6/5]"
      />

      {count > 1 && (
        <ul
          aria-label="Colours"
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }}
          className="mt-3 grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-6"
        >
          {product.colors.map((option) => {
            const active = option.id === color.id;
            return (
              <li key={option.id}>
                <button
                  type="button"
                  onClick={() => onColorChange(option.id)}
                  aria-label={`Show ${option.name}`}
                  aria-pressed={active}
                  className="group block w-full rounded-[2px]! text-left"
                >
                  <ProductArt
                    product={product}
                    colorId={option.id}
                    tone="solid"
                    // Never dimmed: a faded swatch would show the wrong colour.
                    className={cn(
                      "aspect-[4/5] transition-shadow duration-300",
                      active ? "shadow-[0_0_0_1.5px_var(--color-text)]" : "group-hover:shadow-[0_0_0_1px_var(--color-border-strong)]",
                    )}
                  />
                  <span
                    className={cn(
                      "mt-1.5 block truncate font-display text-[0.6rem] font-semibold tracking-[0.14em] uppercase transition-colors",
                      active ? "text-fg" : "text-faint group-hover:text-muted",
                    )}
                  >
                    {option.name}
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
