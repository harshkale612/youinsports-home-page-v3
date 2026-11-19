"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import { animate, motion, useMotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Colorway, Product } from "@/types/merchandise";
import { getColor, getProduct } from "@/data/merchandise/products";
import { categoryLabel, formatPrice } from "@/features/merchandise/lib/catalog";
import { productPath } from "@/features/merchandise/lib/routes";
import { inkFor } from "@/features/merchandise/ui/ProductArt";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Where a tag hangs: x = its left edge (% of the rail's width), cord = how far below the top (% of its height), size = scale of the standard tag. */
type Placement = { x: number; cord: number; size: number };

type TagSpec = {
  slug: string;
  colorId: string;
  /** Tablets and up: four tags across. */
  wide: Placement;
  /** Phones: three tags. A tag without one is left off. */
  narrow?: Placement;
  /** The tag in front where tags overlap. */
  lead?: boolean;
};

/**
 * The pieces on the rail and the colourway each hangs in. Apparel only, so
 * every tag has a real size run to print. A merchandising choice for the
 * launch layout (picked for a balanced row of colours), not a ranking.
 */
const TAGS: TagSpec[] = [
  { slug: "oversized-tee", colorId: "bone", wide: { x: 1.5, cord: 21, size: 0.95 }, narrow: { x: 1, cord: 10, size: 0.92 } },
  {
    slug: "performance-tee",
    colorId: "signal-orange",
    wide: { x: 25, cord: 33, size: 1.1 },
    narrow: { x: 33.4, cord: 24, size: 1.04 },
    lead: true,
  },
  { slug: "training-shorts", colorId: "graphite", wide: { x: 52.2, cord: 14, size: 0.98 } },
  { slug: "training-hoodie", colorId: "heather-grey", wide: { x: 76.3, cord: 27, size: 0.93 }, narrow: { x: 67.6, cord: 6, size: 0.94 } },
];

/** When each tag starts its drop, in seconds after load. */
const DROP_START = 0.3;
const DROP_STAGGER = 0.13;

/**
 * The hero's rail: the lead pieces hanging as swing tags, the way they would
 * on a rail in a shop, each one a link to its product.
 *
 * On load the tags are lowered in one after another and swing themselves
 * still (CSS, so it plays before the page's JavaScript arrives). Brushing
 * the pointer across a tag sets it swinging like a pendulum, harder the
 * faster the pointer moves, slower on a longer cord. With reduced motion
 * the tags simply hang there.
 */
export function HeroTagRail({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  // The pointer's horizontal speed in px/ms, smoothed, for the swing.
  const pointer = useRef({ x: 0, t: 0, v: 0 });

  return (
    <div
      className={cn("relative @container-size", className)}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const p = pointer.current;
        const dt = event.timeStamp - p.t;
        const v = dt > 0 && dt < 120 ? (event.clientX - p.x) / dt : 0;
        p.v = p.v * 0.35 + v * 0.65;
        p.x = event.clientX;
        p.t = event.timeStamp;
      }}
    >
      <ul aria-label="Featured pieces" className="absolute inset-0">
        {TAGS.map((spec, index) => (
          <HeroTag
            key={spec.slug}
            spec={spec}
            index={index}
            reduced={reduced}
            // Only a pointer that is actually moving pushes a tag. A swinging
            // tag can pass under a still cursor and fire enter/leave by
            // itself; an old speed there would keep it swinging forever.
            pointerSpeed={() => (performance.now() - pointer.current.t < 80 ? pointer.current.v : 0)}
          />
        ))}
      </ul>
    </div>
  );
}

function HeroTag({
  spec,
  index,
  reduced,
  pointerSpeed,
}: {
  spec: TagSpec;
  index: number;
  reduced: boolean;
  pointerSpeed: () => number;
}) {
  const rotate = useMotionValue(0);
  const product = getProduct(spec.slug);
  if (!product) return null;
  const color = getColor(product, spec.colorId);

  // A pendulum's period grows with its cord: about 1.3 s on the shortest
  // cord here, 1.7 s on the longest. Lightly damped, so a swing dies away
  // over a few beats.
  const omega = (2 * Math.PI) / (1.15 + spec.wide.cord / 60);
  const swing = (speed: number) => {
    if (reduced) return;
    // Moving right pushes the bottom of the tag right: a negative rotation
    // around its top.
    const kick = Math.max(-34, Math.min(34, -speed * 15));
    if (Math.abs(kick) < 0.6) return;
    animate(rotate, 0, {
      type: "spring",
      stiffness: omega * omega,
      damping: 2 * 0.13 * omega,
      mass: 1,
      velocity: Math.max(-48, Math.min(48, rotate.getVelocity() + kick)),
      restDelta: 0.005,
      restSpeed: 0.02,
    });
  };

  const place = {
    "--w-x": `${spec.wide.x}cqw`,
    "--w-cord": `${spec.wide.cord}cqh`,
    "--w-size": spec.wide.size,
    ...(spec.narrow && {
      "--n-x": `${spec.narrow.x}cqw`,
      "--n-cord": `${spec.narrow.cord}cqh`,
      "--n-size": spec.narrow.size,
    }),
  } as CSSProperties;

  return (
    <li className={cn("hero-tag-slot", spec.lead ? "z-20" : "z-10", !spec.narrow && "max-md:hidden")} style={place}>
      <motion.div style={{ rotate }} className="origin-top will-change-transform">
        <div
          className="store-tag-drop"
          style={{ animationDelay: `${DROP_START + index * DROP_STAGGER}s`, "--swing": index % 2 ? -1 : 1 } as CSSProperties}
        >
          <span aria-hidden className="hero-tag-cord" />
          <div aria-hidden style={{ height: "var(--cord)" }} />
          <Link
            href={productPath(product.slug)}
            aria-label={`${product.shortName} in ${color.name}, ${formatPrice(product.price)}`}
            onPointerEnter={() => swing(pointerSpeed())}
            onPointerLeave={() => swing(pointerSpeed() * 0.6)}
            onClick={() => trackEvent("merch_product_viewed", { slug: product.slug, source: "hero" })}
            className="hero-tag-link group/tag relative z-1 block rounded-md! outline-offset-4"
          >
            <HangTag product={product} color={color} number={String(index + 1).padStart(2, "0")} />
          </Link>
        </div>
      </motion.div>
    </li>
  );
}

/**
 * One swing tag, printed like the card on a new garment: its number and its
 * badge ("New") either side of the eyelet, the department over the name set
 * large, then the colourway, the size run, a barcode and the price. Sized
 * with container units, so it prints the same at every tag size.
 */
function HangTag({ product, color, number }: { product: Product; color: Colorway; number: string }) {
  const words = product.shortName.split(" ");
  // The longest word fills about four-fifths of the tag's width.
  const nameSize = Math.min(15, 116 / Math.max(...words.map((word) => word.length)));

  return (
    <div className="hang-tag-lift">
      <div className="hang-tag-shadow">
        <div
          aria-hidden
          className="hang-tag @container select-none"
          style={{ "--tag-bg": color.hex, "--tag-ink": inkFor(color.hex, "solid") } as CSSProperties}
        >
          <span className="hang-tag-eyelet" />

          {/* Either side of the eyelet: the hole sits on the centre line,
              so each side gets a little over a third of the width. */}
          <span
            className="absolute top-[11.5cqw] left-[9cqw] -translate-y-1/2 font-display font-semibold tracking-[0.16em] uppercase"
            style={{ fontSize: "max(0.45rem, 4.4cqw)" }}
          >
            No.{number}
          </span>
          {/* Only on tags wide enough for "Essential" beside the eyelet. */}
          {product.badge && (
            <span
              className="absolute top-[11.5cqw] right-[8cqw] -translate-y-1/2 @max-[9.5rem]:hidden rounded-full bg-[var(--tag-ink)] px-[2.4cqw] py-[0.9cqw] font-display leading-none font-bold tracking-[0.12em] text-[var(--tag-bg)] uppercase"
              style={{ fontSize: "max(0.42rem, 3.9cqw)" }}
            >
              {product.badge}
            </span>
          )}

          <p
            className="absolute inset-x-[9cqw] top-[23cqw] font-display font-semibold tracking-[0.16em] uppercase opacity-70"
            style={{ fontSize: "max(0.45rem, 4.4cqw)" }}
          >
            {categoryLabel(product.category)}
          </p>

          <p
            className="absolute inset-x-[9cqw] top-[30.5cqw] font-display font-bold uppercase leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: `${nameSize}cqw` }}
          >
            {words.map((word, i) => (
              <span key={i} className="block whitespace-nowrap">
                {word}
              </span>
            ))}
          </p>

          <div className="absolute inset-x-[9cqw] bottom-[8cqw]">
            <p className="font-display font-semibold tracking-[0.04em]" style={{ fontSize: "max(0.5rem, 5cqw)" }}>
              {color.name}
            </p>
            {product.sizes && (
              <p
                className="mt-[1.4cqw] flex gap-[2.6cqw] font-display font-medium tracking-[0.06em] opacity-70"
                style={{ fontSize: "max(0.45rem, 4.3cqw)" }}
              >
                {product.sizes.map((size) => (
                  <span key={size}>{size}</span>
                ))}
              </p>
            )}
            <Barcode seed={product.slug} className="mt-[5cqw] block h-[9cqw] w-[62%] opacity-85" />
            <div className="mt-[4.5cqw] flex items-end justify-between border-t border-current/25 pt-[3.4cqw]">
              <span className="tabular font-display font-semibold tracking-[-0.01em]" style={{ fontSize: "9.5cqw" }}>
                {formatPrice(product.price)}
              </span>
              <ArrowUpRight
                className="size-[8.5cqw] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/tag:translate-x-[0.8cqw] group-hover/tag:translate-y-[-0.8cqw]"
                strokeWidth={2}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Printed bars, the same for a product every time (seeded by its slug, so
 * the server and the browser draw the same ones). Decoration only: they
 * encode nothing.
 */
function Barcode({ seed, className }: { seed: string; className?: string }) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619);

  const bars: { x: number; width: number }[] = [];
  let x = 0;
  while (x < 64) {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
    hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
    hash = (hash ^ (hash >>> 16)) >>> 0;
    const width = 1 + (hash % 3);
    bars.push({ x, width });
    x += width + 1 + ((hash >>> 4) % 2);
  }

  return (
    <svg viewBox={`0 0 ${x} 10`} preserveAspectRatio="none" className={className}>
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} width={bar.width} height="10" fill="currentColor" />
      ))}
    </svg>
  );
}
