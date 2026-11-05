"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ResolvedCartLine } from "@/stores/cartStore";
import { getProductPhotos } from "@/data/merchandise/photos";
import { formatPrice, variantLabel } from "@/features/merchandise/lib/catalog";
import { productPath } from "@/features/merchandise/lib/routes";
import { MerchImage } from "@/features/merchandise/ui/MerchImage";
import { QuantityStepper, Swatch } from "@/features/merchandise/ui/VariantPickers";
import { EASE, TYPE } from "@/features/merchandise/ui/styles";

/**
 * One line in the bag: the piece, its colour and size, the quantity and what
 * it all comes to. A line added a moment ago says so briefly.
 */
export function CartLineItem({
  item,
  justAdded,
  onQuantityChange,
  onRemove,
  onNavigate,
}: {
  item: ResolvedCartLine;
  justAdded: boolean;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
  /** Following a link out of the bag closes it. */
  onNavigate: () => void;
}) {
  const { line, product, color, lineTotal } = item;
  const variant = variantLabel(color.name, line.size);
  const { main } = getProductPhotos(product, line.colorId);
  const href = productPath(product.slug);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 32, transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
      transition={{ duration: 0.4, ease: EASE, layout: { duration: 0.4, ease: EASE } }}
      className="relative flex gap-4 border-b border-tint/[0.07] py-5 last:border-0"
    >
      {/* The photo repeats the name's link for pointer users; one stop for keyboards. */}
      <Link href={href} onClick={onNavigate} tabIndex={-1} aria-hidden className="shrink-0 rounded-xl!">
        <MerchImage photo={main} placeholder="xs" sizes="80px" className="aspect-[4/5] w-20 rounded-xl" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {justAdded && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 4.5, times: [0, 0.08, 0.85, 1] }}
                className="mb-1.5 inline-flex rounded-full bg-orange-soft px-2 py-0.5 font-display text-[0.55rem] font-semibold tracking-[0.18em] text-orange-strong uppercase"
              >
                Just added
              </motion.span>
            )}
            <h3 className="font-display text-[0.95rem] leading-snug font-semibold tracking-[-0.01em] text-fg">
              <Link href={href} onClick={onNavigate} className="rounded-sm! transition-colors hover:text-orange-strong">
                {product.shortName}
              </Link>
            </h3>
            <p className="mt-1 flex items-center gap-2 text-[0.8rem] text-muted">
              <Swatch color={color} className="size-3 shrink-0" />
              {variant}
            </p>
            <p className="tabular mt-0.5 text-[0.78rem] text-faint">{formatPrice(product.price)} each</p>
          </div>
          <p className={`${TYPE.price} shrink-0 text-[0.95rem]`}>{formatPrice(lineTotal)}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantityStepper
            size="sm"
            value={line.quantity}
            onChange={onQuantityChange}
            label={`Quantity, ${product.shortName}, ${variant}`}
          />
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${product.shortName}, ${variant}`}
            className="rounded-full! px-2 py-1 text-[0.78rem] text-muted underline decoration-tint/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-orange"
          >
            Remove
          </button>
        </div>
      </div>
    </motion.li>
  );
}
