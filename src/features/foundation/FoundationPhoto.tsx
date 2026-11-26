"use client";

import Image from "next/image";
import { createContext, useContext, useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import {
  FOUNDATION_PHOTOS,
  type FoundationPhoto as FoundationPhotoConfig,
  type FoundationPhotoId,
  type FoundationPhotoSources,
} from "@/data/foundation";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { EASE } from "@/features/foundation/motion";

const PhotoSources = createContext<FoundationPhotoSources | null>(null);

/** Hands the page the photographs that are in place (see `resolveFoundationPhotos`). */
export function FoundationPhotosProvider({
  sources,
  children,
}: {
  sources: FoundationPhotoSources;
  children: React.ReactNode;
}) {
  return <PhotoSources value={sources}>{children}</PhotoSources>;
}

/** The colour of the light a portrait stands in: orange for the athlete, blue for the founder. */
const HALO = {
  orange: "bg-[radial-gradient(closest-side,rgb(var(--orange-rgb)/calc(0.24*var(--glow))),transparent)]",
  blue: "bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/calc(0.22*var(--glow))),transparent)]",
} as const;

/**
 * One of the page's two portraits (`FOUNDATION_PHOTOS`), framed to show it
 * off: deep rounded corners, a hairline edge that keeps the photograph crisp
 * against either theme, and a halo of light behind it in the person's colour.
 *
 * As it scrolls into view the frame rises open from the bottom while the
 * picture settles back to size, and the halo comes up behind it. After that
 * the picture drifts a little inside the frame as the page scrolls, so the
 * frame reads as a window rather than a sticker, and it leans in slightly
 * on hover. With reduced motion it's simply there and holds still.
 *
 * The frame's shape comes from `className` (an aspect ratio), never from the
 * photograph, so nothing moves when it loads. `children` are laid over the
 * frame, positioned against it but not clipped by it, and enter with it: give
 * them `variants` with `hidden` and `shown` states (`shown` runs once the
 * frame is in view). Pass `as="figure"` when a child is the `figcaption`.
 *
 * Until its file is in `public/`, the frame holds a placeholder (a studio
 * backdrop with the person's initials), never a broken image.
 */
export function FoundationPhoto({
  id,
  sizes,
  className,
  accent = "orange",
  as = "div",
  children,
}: {
  id: FoundationPhotoId;
  /** The `sizes` the photograph is served at; see `next/image`. */
  sizes: string;
  /** The frame: its shape (an aspect ratio) and placement. */
  className?: string;
  accent?: keyof typeof HALO;
  as?: "div" | "figure";
  children?: React.ReactNode;
}) {
  const src = useContext(PhotoSources)?.[id] ?? null;
  const photo = FOUNDATION_PHOTOS[id];
  const reducedMotion = usePrefersReducedMotion();

  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  // Kept bound with reduced motion, just flattened (see `usePrefersReducedMotion`).
  const drift = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0%", "0%"] : ["-4%", "4%"]);

  const duration = (seconds: number) => (reducedMotion ? 0 : seconds);
  const unveil: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0% round 2rem)" },
    shown: { clipPath: "inset(0% 0% 0% 0% round 2rem)", transition: { duration: duration(1.3), ease: EASE } },
  };
  const settle: Variants = {
    hidden: { scale: 1.14 },
    shown: { scale: 1, transition: { duration: duration(1.9), ease: EASE } },
  };
  const glow: Variants = {
    hidden: { opacity: 0 },
    shown: { opacity: 1, transition: { duration: duration(1.6), ease: EASE, delay: duration(0.35) } },
  };

  const Stage = as === "figure" ? motion.figure : motion.div;

  return (
    <Stage
      data-photo={id}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      className={cn("group/photo relative isolate", className)}
    >
      <motion.span
        aria-hidden
        variants={glow}
        className={cn("pointer-events-none absolute -inset-[16%] -z-10", HALO[accent])}
      />
      <motion.span
        aria-hidden
        variants={glow}
        className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] shadow-[var(--shadow-card)]"
      />

      <motion.div
        ref={frame}
        variants={unveil}
        className="absolute inset-0 overflow-hidden rounded-[2rem] bg-[image:var(--photo-backdrop)]"
      >
        <motion.div variants={settle} className="absolute inset-0">
          {/* Taller than the frame by the drift's reach, so its edges never show. */}
          <motion.div style={{ y: drift }} className="absolute inset-x-0 -inset-y-[5%]">
            {src ? (
              <Image
                src={src}
                alt={photo.alt}
                fill
                sizes={sizes}
                className="object-cover transition-[scale] duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/photo:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover/photo:scale-100"
                style={{ objectPosition: photo.focus }}
              />
            ) : (
              <PhotoPlaceholder photo={photo} />
            )}
          </motion.div>
        </motion.div>

        {/* The hairline edge, over the picture so it holds on light and dark photographs alike. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-tint/12 ring-inset transition-shadow duration-500 group-hover/photo:ring-tint/20"
        />
      </motion.div>

      {children}
    </Stage>
  );
}

/**
 * What a frame shows until its photograph is added. Purely visual: the frame
 * is hidden from assistive tech until there's a real picture to describe.
 */
function PhotoPlaceholder({ photo }: { photo: FoundationPhotoConfig }) {
  return (
    <div aria-hidden className="@container absolute inset-0 bg-[image:var(--photo-backdrop)]">
      <div className="film-grain absolute inset-0" />
      {photo.monogram && (
        <span className="absolute inset-0 flex items-center justify-center font-display text-[42cqw] leading-none font-semibold tracking-[-0.07em] text-[var(--photo-monogram)] select-none">
          {photo.monogram}
        </span>
      )}
      <span className="photo-corners absolute inset-[9%]" />
      <span className="absolute top-[11%] left-[11%] flex items-center gap-2 font-display text-[0.58rem] font-semibold tracking-[0.24em] text-[var(--photo-label)] uppercase">
        <span className="size-1 rounded-full bg-current" />
        {photo.label}
      </span>
    </div>
  );
}
