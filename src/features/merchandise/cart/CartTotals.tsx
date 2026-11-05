import { formatPrice } from "@/features/merchandise/lib/catalog";
import { TYPE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * Subtotal, shipping and total — shared by the bag drawer and checkout, so
 * the two can never disagree.
 *
 * No shipping rates or taxes have been set for the store yet, so shipping
 * says exactly that instead of inventing a fee, and the total is the
 * subtotal of what's in the bag.
 */
export function CartTotals({ subtotal, className }: { subtotal: number; className?: string }) {
  return (
    <dl className={cn("space-y-2.5 text-[0.9rem]", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <dt className="text-muted">Subtotal</dt>
        <dd className={TYPE.price}>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <dt className="text-muted">Shipping</dt>
        <dd className="text-right text-faint">To be confirmed</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-tint/[0.08] pt-3.5">
        <dt className="font-display text-[0.95rem] font-semibold text-fg">Total</dt>
        <dd className={cn(TYPE.price, "text-[1.2rem]")}>{formatPrice(subtotal)}</dd>
      </div>
    </dl>
  );
}

/** The plain statement every money surface carries while the store is a demo. */
export function DemoStoreNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-[0.74rem] leading-relaxed text-faint", className)}>
      Demo store: prices are illustrative, and no orders or payments are taken yet. Shipping
      and taxes will be confirmed before launch.
    </p>
  );
}
