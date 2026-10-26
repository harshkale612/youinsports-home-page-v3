"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CONTACT_PATH } from "@/data/faq";
import { trackEvent } from "@/lib/analytics";

const ease = [0.16, 1, 0.3, 1] as const;

/** The blank questions' lengths, varied the way real ones are. */
const GHOST_ROWS = ["72%", "54%", "64%"];

/**
 * A topic whose answers are still being written, standing where its
 * questions will go: the board on display in a window, "Coming soon." and
 * where to look in the meantime, then blank question rows with a glint
 * passing over them now and then, fading out down the panel.
 *
 * Its own copy only repeats what the Products page already says about the
 * board.
 */
export function FaqComingSoon({ id }: { id: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, ease }}
      className="@container relative overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-[var(--shadow-card)] backdrop-blur-xl"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 -right-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(var(--orange-rgb)/calc(0.14*var(--glow))),transparent_65%)]"
      />

      <div className="relative grid gap-6 p-5 md:p-7 @xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] @xl:items-center @xl:gap-8">
        <Showcase />

        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-orange-soft py-1 pr-3 pl-2 font-display text-[0.6rem] font-semibold tracking-[0.2em] text-orange-strong uppercase">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-orange" />
              <span className="relative size-2 rounded-full bg-orange" />
            </span>
            Answers in the works
          </p>
          {/* Lettered like the coming-soon pages' headline. */}
          <h4 className="mt-4 font-display text-[1.6rem] leading-none font-semibold tracking-[-0.03em] text-fg md:text-[1.9rem]">
            Coming <span className="text-brand">soon</span>
            <span className="text-accent">.</span>
          </h4>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-pretty text-muted">
            We’re writing up the questions people ask about the smart chessboard. Until then, its page shows
            what the board does, and the team can answer the rest.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink
              href="/products"
              variant="secondary"
              showArrow
              onClick={() => trackEvent("faq_cta_clicked", { target: "coming-soon-products", topic: id })}
            >
              See the chessboard
            </ButtonLink>
            <a
              href={CONTACT_PATH}
              onClick={() => trackEvent("faq_cta_clicked", { target: "coming-soon-email", topic: id })}
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-accent-strong"
            >
              Ask the team
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </div>

      <GhostRows />
    </motion.div>
  );
}

/**
 * The board set up in a display window, as on the Products page: it drops
 * into place when the panel arrives, then hovers a breath above its shadow.
 * The window's ground and edge follow the page theme.
 */
function Showcase() {
  return (
    <div className="relative h-44 overflow-hidden rounded-2xl bg-[image:var(--showcase-surface)] ring-1 ring-[var(--showcase-edge)] ring-inset sm:h-52 @xl:h-60">
      <div
        aria-hidden
        className="absolute top-[52%] left-1/2 h-[110%] w-[125%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--orange-rgb)/calc(0.4*var(--glow))),transparent)]"
      />
      <div
        aria-hidden
        className="absolute -top-1/2 -left-1/4 h-full w-3/4 rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/calc(0.3*var(--glow))),transparent)]"
      />
      <span
        aria-hidden
        className="absolute bottom-[9%] left-1/2 h-7 w-[60%] -translate-x-1/2 animate-hover-shadow rounded-[50%] bg-[radial-gradient(closest-side,var(--piece-shadow),transparent)]"
      />
      <motion.div
        initial={{ y: -32, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 1, ease, delay: 0.25 }}
        className="absolute inset-x-[8%] top-[14%] bottom-[13%]"
      >
        <div className="size-full animate-hover">
          <Image
            src="/products/board-set.webp"
            alt="The smart chessboard with all 32 pieces set up"
            width={1400}
            height={768}
            sizes="(min-width: 1280px) 24rem, (min-width: 768px) 40rem, 92vw"
            draggable={false}
            className="size-full object-contain select-none"
          />
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Rows shaped like the questions in the other topics' panels (same padding,
 * number and toggle), with bars where the text will go. A glint runs along
 * the bars one after another every few seconds; with reduced motion they
 * hold still.
 */
function GhostRows() {
  return (
    <ul
      aria-hidden
      className="relative divide-y divide-tint/[0.07] border-t border-tint/[0.07] [mask-image:linear-gradient(180deg,black_15%,transparent)]"
    >
      {GHOST_ROWS.map((width, i) => (
        <li key={width} className="flex items-center gap-4 px-5 py-5 md:gap-5 md:px-7 md:py-6">
          <span className="tabular hidden w-6 shrink-0 font-display text-xs font-semibold text-faint sm:block">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1">
            <span
              className="block h-2.5 animate-sheen rounded-full bg-gradient-to-r from-tint/[0.07] from-40% via-tint/[0.2] via-50% to-tint/[0.07] to-60% bg-[length:300%_100%]"
              style={{ width, animationDelay: `${2.2 + i * 0.3}s` }}
            />
          </span>
          <span className="size-9 shrink-0 rounded-full border border-dashed border-tint/15" />
        </li>
      ))}
    </ul>
  );
}
