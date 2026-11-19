import type { CSSProperties } from "react";
import type { Product } from "@/types/merchandise";
import { getColor } from "@/data/merchandise/products";
import { categoryLabel } from "@/features/merchandise/lib/catalog";
import { cn } from "@/lib/utils";

type Tone = "tint" | "solid";

function channels(hex: string) {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
}

/** WCAG relative luminance of a `#rrggbb` colour. */
function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** HSL saturation, 0–1. */
function saturation(hex: string) {
  const [r, g, b] = channels(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  return max === min ? 0 : (max - min) / (1 - Math.abs(2 * lightness - 1));
}

/**
 * The type colour for a colourway. On a solid tile: warm white or deep
 * navy-charcoal, whichever reads. On a tint (daylight): the colourway itself
 * when it is dark enough (navy, graphite), a deepened version of a vivid one
 * (orange), charcoal for the light ones. At night tints use pale type, set
 * in CSS. The hero's swing tags use the `solid` pairing too.
 */
export function inkFor(hex: string, tone: Tone) {
  const l = luminance(hex);
  if (tone === "solid") return l < 0.2 ? "#f7f7f5" : "#0f1a22";
  if (l < 0.1) return hex;
  if (saturation(hex) > 0.5) return `color-mix(in oklab, ${hex} 62%, #17191c)`;
  return "#17191c";
}

/**
 * A product shown as its name: the store's stand-in for photography.
 *
 * The name is set large in the bottom corner, a word to a line, sized to the
 * tile with container units so the same component works from a 44px bag
 * thumbnail to the product page. Below about 7.5rem it shows just the kind
 * of piece ("HOODIE", "BAG"); from 10rem a small category line sits on top.
 *
 * `tint` washes the brief's soft grey with the colourway (deep navy-black at
 * night); `solid` is the colourway itself. Picking another colour eases the
 * tile into it (see "Product name tiles" in `globals.css`); inside an element
 * marked `data-art-card`, hovering eases the name forward a touch.
 *
 * Decorative (`aria-hidden`): the name is always in the text beside it.
 */
export function ProductArt({
  product,
  colorId = null,
  tone = "tint",
  showColor = false,
  className,
}: {
  product: Product;
  colorId?: string | null;
  tone?: Tone;
  /** Names the colourway in the top line (product page, quick view, hero). */
  showColor?: boolean;
  /** The frame: aspect ratio and width. */
  className?: string;
}) {
  const color = getColor(product, colorId);
  const words = product.shortName.split(" ");
  const kind = words[words.length - 1];
  // Sized so the longest word fills about four-fifths of the tile's width.
  const nameSize = Math.min(16, 126 / Math.max(...words.map((word) => word.length)));
  const kindSize = Math.min(30, 104 / kind.length);

  const style = {
    "--art-swatch-base": color.hex,
    "--art-ink-base": inkFor(color.hex, tone),
  } as CSSProperties;

  return (
    <div
      aria-hidden
      className={cn(
        "product-art @container relative isolate overflow-hidden select-none",
        tone === "solid" && "product-art-solid",
        className,
      )}
      style={style}
    >
      <div
        className="absolute inset-x-[7cqw] top-[6.5cqw] hidden items-baseline justify-between gap-4 font-display font-semibold tracking-[0.16em] uppercase opacity-75 @min-[10rem]:flex"
        style={{ fontSize: "clamp(0.5rem, 3.1cqw, 0.8rem)" }}
      >
        <span className="truncate">{categoryLabel(product.category)}</span>
        {showColor && <span className="shrink-0">{color.name}</span>}
      </div>

      <p
        className="product-art-type absolute inset-x-[7cqw] bottom-[6.5cqw] font-display font-bold uppercase leading-[0.88] tracking-[-0.035em] before:mb-[0.35em] before:block before:h-px before:w-[0.9em] before:bg-current before:opacity-50 @max-[7.5rem]:hidden"
        style={{ fontSize: `${nameSize}cqw` }}
      >
        {words.map((word, i) => (
          <span key={i} className="block whitespace-nowrap">
            {word}
          </span>
        ))}
      </p>

      <p
        className="product-art-type absolute inset-x-[9cqw] bottom-[9cqw] hidden font-display font-bold uppercase leading-none tracking-[-0.03em] whitespace-nowrap @max-[7.5rem]:block"
        style={{ fontSize: `${kindSize}cqw` }}
      >
        {kind}
      </p>
    </div>
  );
}
