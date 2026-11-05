"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check, ChevronDown, Info, ShoppingBag } from "lucide-react";
import { SiteNav } from "@/components/navigation/SiteNav";
import { Container } from "@/components/ui/Primitives";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CURRENCY } from "@/data/merchandise/products";
import { formatPrice, itemCount } from "@/features/merchandise/lib/catalog";
import { SHOP_ALL_PATH, STORE_PATH } from "@/features/merchandise/lib/routes";
import { Breadcrumbs } from "@/features/merchandise/ui/Breadcrumbs";
import { EASE, PANEL, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { CheckoutForm } from "@/features/merchandise/checkout/CheckoutForm";
import { OrderSummary } from "@/features/merchandise/checkout/OrderSummary";
import { buildOrderLines, submitOrder, type OrderAddress, type OrderContact } from "@/features/merchandise/checkout/order";
import { cartSubtotal, useCartStore } from "@/stores/cartStore";
import { useShopHydrated } from "@/stores/shopHydration";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Confirmation = {
  reference: string;
  name: string;
  city: string;
  items: number;
  subtotal: number;
};

/**
 * Checkout, honestly labelled as a demo: real validation, a real order
 * summary, and a confirmation that says nothing was charged or placed.
 * The bag is left as it was, so trying checkout costs the shopper nothing.
 */
export function CheckoutExperience() {
  const hydrated = useShopHydrated();
  const lines = useCartStore((state) => state.lines);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cartSubtotal(lines);

  async function placeOrder({ contact, address }: { contact: OrderContact; address: OrderAddress }) {
    const orderLines = buildOrderLines(lines);
    const result = await submitOrder({ contact, address, lines: orderLines, subtotal, currency: CURRENCY });
    // Totals only — never the shopper's details.
    trackEvent("merch_checkout_submitted", { items: count, subtotal, demo: true });
    setConfirmation({ reference: result.reference, name: address.fullName, city: address.city, items: count, subtotal });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  let body: React.ReactNode;
  if (!hydrated) body = <CheckoutSkeleton />;
  else if (confirmation) body = <OrderConfirmed confirmation={confirmation} />;
  else if (lines.length === 0) body = <EmptyCheckout />;
  else
    body = (
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <MobileSummary count={count} subtotal={subtotal} />
          <CheckoutForm onSubmit={placeOrder} />
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="lg:sticky lg:top-28">
            <OrderSummary />
          </div>
        </div>
      </div>
    );

  return (
    <MotionConfig reducedMotion="user">
      <SiteNav />

      <main className="relative overflow-x-clip pt-28 pb-[var(--section-y)] md:pt-32">
        <Container>
          <Breadcrumbs items={[{ label: "Merchandise", href: STORE_PATH }, { label: "Checkout" }]} />

          <motion.header {...REVEAL} className="mt-8 md:mt-10">
            <p className={TYPE.eyebrow}>Demo checkout</p>
            <h1 className={cn(TYPE.sectionSm, "mt-4")}>
              Checkout<span className="text-accent">.</span>
            </h1>
            <p className="mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-accent-line bg-accent-soft px-4 py-3 text-[0.88rem] leading-relaxed text-fg">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-strong" />
              Demo checkout — no payment is taken and no order is placed. Your details stay in this
              browser tab and are never sent anywhere.
            </p>
          </motion.header>

          <div className="mt-10 md:mt-12">{body}</div>
        </Container>
      </main>
    </MotionConfig>
  );
}

/** Phones and tablets: the summary folds away above the form. */
function MobileSummary({ count, subtotal }: { count: number; subtotal: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-10 lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="checkout-summary-mobile"
        onClick={() => setOpen((value) => !value)}
        className={cn(PANEL, "flex w-full items-center justify-between gap-4 rounded-2xl! px-5 py-4 text-left shadow-[var(--shadow-tile)]")}
      >
        <span className="flex items-center gap-3 font-display text-[0.92rem] font-semibold text-fg">
          <ShoppingBag aria-hidden className="size-4 text-accent-strong" />
          {open ? "Hide order summary" : "Show order summary"}
          <ChevronDown aria-hidden className={cn("size-4 text-muted transition-transform duration-300", open && "rotate-180")} />
        </span>
        <span className="tabular font-display text-[1rem] font-semibold text-fg">
          {formatPrice(subtotal)}
          <span className="sr-only">, {itemCount(count)}</span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="checkout-summary-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-3"
          >
            <OrderSummary headingId="order-summary-title-mobile" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrderConfirmed({ confirmation }: { confirmation: Confirmation }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const clear = useCartStore((state) => state.clear);
  const bagEmpty = useCartStore((state) => state.lines.length === 0);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <motion.section
      aria-labelledby="order-confirmed-title"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn(PANEL, "relative mx-auto max-w-2xl overflow-hidden px-6 py-12 text-center sm:px-12")}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--orange-rgb)/calc(0.14*var(--glow))),transparent_65%)]"
      />
      <span className="relative mx-auto flex size-16 items-center justify-center rounded-full bg-brand-cta text-ink">
        <Check aria-hidden className="size-7" strokeWidth={2.5} />
      </span>
      <p className={cn(TYPE.eyebrow, "relative mt-8")}>Demo order</p>
      <h2
        id="order-confirmed-title"
        ref={headingRef}
        tabIndex={-1}
        className={cn(TYPE.title, "relative mt-3 outline-none!")}
      >
        Demo order complete
      </h2>
      <p className="relative mx-auto mt-4 max-w-[46ch] text-pretty text-[0.95rem] leading-relaxed text-muted">
        This was a demo: no payment was taken and no order was placed.{" "}
        {cleared || bagEmpty ? "Your bag is now empty." : "Your bag is still saved."}
      </p>

      <dl className="relative mx-auto mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-tint/[0.08] bg-tint/[0.08] text-left">
        {[
          ["Demo reference", confirmation.reference],
          ["Items", itemCount(confirmation.items)],
          ["Would deliver to", `${confirmation.name}, ${confirmation.city}`],
          ["Total", formatPrice(confirmation.subtotal)],
        ].map(([label, value]) => (
          <div key={label} className="bg-panel px-4 py-3.5">
            <dt className={TYPE.label}>{label}</dt>
            <dd className="tabular mt-1.5 truncate text-[0.9rem] font-medium text-fg">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href={STORE_PATH} size="lg" showArrow>
          Back to the store
        </ButtonLink>
        {!(cleared || bagEmpty) && (
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              clear();
              setCleared(true);
              headingRef.current?.focus();
            }}
          >
            Clear my bag
          </Button>
        )}
      </div>
    </motion.section>
  );
}

function EmptyCheckout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex flex-col items-center rounded-3xl border border-dashed border-tint/[0.12] px-6 py-20 text-center"
    >
      <span className="flex size-16 items-center justify-center rounded-full border border-tint/10 bg-tile text-faint shadow-[var(--shadow-tile)]">
        <ShoppingBag aria-hidden className="size-6" strokeWidth={1.6} />
      </span>
      <h2 className="mt-6 font-display text-[clamp(1.4rem,2.4vw,1.8rem)] font-semibold tracking-[-0.02em] text-fg">
        Your bag is empty
      </h2>
      <p className="mt-3 max-w-[36ch] text-pretty text-[0.95rem] leading-relaxed text-muted">
        Add a few pieces from the collection, then come back here to check out.
      </p>
      <ButtonLink href={SHOP_ALL_PATH} size="lg" showArrow className="mt-9">
        Shop the collection
      </ButtonLink>
    </motion.div>
  );
}

function CheckoutSkeleton() {
  return (
    <div aria-hidden className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="space-y-5 lg:col-span-7">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-12 animate-pulse rounded-2xl bg-tint/[0.05]" />
        ))}
      </div>
      <div className="hidden h-80 animate-pulse rounded-3xl bg-tint/[0.05] lg:col-span-5 lg:block" />
    </div>
  );
}
