import { Fragment } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/types/merchandise";
import { CONTACT_PATH, RETURNS_PATH, SHIPPING_PATH } from "@/features/merchandise/lib/routes";
import { cn } from "@/lib/utils";

const INLINE_LINK =
  "rounded-[2px]! text-fg underline decoration-tint/30 underline-offset-4 transition-colors hover:decoration-fg";

/**
 * Highlights, details, and delivery & returns — native disclosures, so they
 * open with a keyboard and a screen reader without any help. Delivery and
 * returns say honestly that the terms aren't published yet.
 */
export function ProductDetails({ product, className }: { product: Product; className?: string }) {
  const sections = [
    {
      title: "Highlights",
      open: true,
      body: (
        <ul className="space-y-2.5">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-fg" strokeWidth={2.2} />
              {highlight}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "Product details",
      body: (
        <dl className="grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-x-8 gap-y-2.5">
          {product.details.map((detail) => (
            <Fragment key={detail.label}>
              <dt className="text-faint">{detail.label}</dt>
              <dd className="text-fg">{detail.value}</dd>
            </Fragment>
          ))}
        </dl>
      ),
    },
    {
      title: "Delivery & returns",
      body: (
        <p>
          Delivery options and return terms will be published before the store opens. See{" "}
          <Link href={SHIPPING_PATH} className={INLINE_LINK}>
            shipping
          </Link>{" "}
          and{" "}
          <Link href={RETURNS_PATH} className={INLINE_LINK}>
            returns
          </Link>{" "}
          for updates, or{" "}
          <Link href={CONTACT_PATH} className={INLINE_LINK}>
            contact us
          </Link>{" "}
          with any question.
        </p>
      ),
    },
  ];

  return (
    <div className={cn("border-t border-tint/10", className)}>
      {sections.map((section) => (
        <details key={section.title} open={section.open} className="group border-b border-tint/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[2px]! py-5 font-display text-[0.72rem] font-semibold tracking-[0.16em] text-fg uppercase transition-colors hover:text-muted [&::-webkit-details-marker]:hidden">
            {section.title}
            <Plus
              aria-hidden
              className="size-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <div className="pb-6 text-[0.92rem] leading-relaxed text-muted">{section.body}</div>
        </details>
      ))}
    </div>
  );
}
