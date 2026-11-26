"use client";

import { Fragment, useId } from "react";
import { motion } from "motion/react";
import { HeartHandshake } from "lucide-react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { FoundationPhoto } from "@/features/foundation/FoundationPhoto";
import { Sentence } from "@/features/foundation/Sentence";
import { EASE, reveal } from "@/features/foundation/motion";
import { FEATURED_ATHLETE as ATHLETE, FOUNDATION_SECTIONS as SECTIONS } from "@/data/foundation";

/**
 * Shraddha Kadu's story, as an editorial spread: her portrait on one side
 * (it holds its place on wide screens while the story scrolls past), with
 * the Foundation's seal turning on its corner, and on the other her name and
 * sports, the story, the support she received set out as a record, and her
 * own words.
 *
 * On phones it reads top to bottom: name, portrait, story.
 */
export function AthleteSpotlight() {
  return (
    <section
      id={SECTIONS.athletes}
      tabIndex={-1}
      aria-labelledby="athlete-name"
      // `overflow-x-clip`, not `overflow-hidden`: hidden would make the section
      // a scroll container and stop the portrait sticking.
      className="relative scroll-mt-20 overflow-x-clip py-[var(--section-y)] outline-none!"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-[30%] -left-80 size-[52rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--orange-rgb)/calc(0.09*var(--glow))),transparent)]"
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-14">
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel index="03">{ATHLETE.label}</SectionLabel>
            <motion.h2
              id="athlete-name"
              {...reveal(0.05)}
              className="mt-7 font-display text-[clamp(3.1rem,13.5vw,5rem)] leading-[0.9] font-semibold tracking-[-0.05em] text-balance text-fg lg:text-[clamp(4rem,6.4vw,6.8rem)]"
            >
              {ATHLETE.name}
            </motion.h2>
            <motion.p
              {...reveal(0.12)}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[0.7rem] font-semibold tracking-[0.24em] text-muted uppercase"
            >
              {ATHLETE.sports.map((sport, i) => (
                <Fragment key={sport}>
                  {i > 0 && (
                    <>
                      <span aria-hidden className="h-3.5 w-px bg-tint/25" />
                      <span className="sr-only">, </span>
                    </>
                  )}
                  <span>{sport}</span>
                </Fragment>
              ))}
            </motion.p>
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <FoundationPhoto
              id="shraddhaPortrait"
              accent="orange"
              // The frame's width plus the drift's overscan (see `FoundationPhoto`).
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 40rem, 110vw"
              // Sticks low enough that the seal over its top corner clears the navbar.
              className="mx-auto aspect-4/5 max-w-[36rem] lg:sticky lg:top-[8.5rem] lg:max-w-none"
            >
              <Seal />
            </FoundationPhoto>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <motion.h3 {...reveal()} className="display-md text-balance text-fg">
              <Sentence text={ATHLETE.heading} />
            </motion.h3>
            <motion.p
              {...reveal(0.06)}
              className="mt-6 text-base leading-relaxed text-pretty text-muted md:text-[1.08rem]"
            >
              {ATHLETE.story}
            </motion.p>

            <SupportRecord />
            <Testimonial />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The words around the seal, set once around the full circle. */
const SEAL_TEXT = `${ATHLETE.label} • ${ATHLETE.support.issuer} • `.toUpperCase();
const SEAL_RADIUS = 47;

/**
 * The Foundation's seal on the corner of her portrait, like the stamp on a
 * team photograph: "Supported athlete · YouInSports Foundation" turning
 * slowly around a lit orange centre. It stamps down once the photograph has
 * opened. Inside the frame's corner on phones; from `lg` it sits across the
 * corner, half over the photograph and half over the page.
 *
 * Decorative: the heading beside it already says all of this.
 */
function Seal() {
  const pathId = useId();

  return (
    <motion.div
      aria-hidden
      variants={{
        hidden: { opacity: 0, scale: 0.55, rotate: -70 },
        shown: { opacity: 1, scale: 1, rotate: 0, transition: { delay: 0.9, duration: 1.2, ease: EASE } },
      }}
      className="absolute top-4 right-4 size-[6.75rem] sm:top-5 sm:right-5 sm:size-32 lg:-top-10 lg:-right-10 lg:size-[8.75rem]"
    >
      <div className="relative size-full rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-[var(--glass-shadow)] backdrop-blur-xl">
        <svg viewBox="0 0 120 120" className="foundation-spin absolute inset-0 size-full overflow-visible">
          <defs>
            {/* A full circle, starting at its left and running clockwise over the top. */}
            <path
              id={pathId}
              d={`M ${60 - SEAL_RADIUS} 60 a ${SEAL_RADIUS} ${SEAL_RADIUS} 0 1 1 ${SEAL_RADIUS * 2} 0 a ${SEAL_RADIUS} ${SEAL_RADIUS} 0 1 1 ${-SEAL_RADIUS * 2} 0`}
            />
          </defs>
          <text className="fill-fg font-display text-[7.6px] font-semibold">
            <textPath
              href={`#${pathId}`}
              textLength={2 * Math.PI * SEAL_RADIUS - 1}
              lengthAdjust="spacing"
              dominantBaseline="central"
            >
              {SEAL_TEXT.split("•").map((part, i, parts) => (
                <Fragment key={i}>
                  {part}
                  {i < parts.length - 1 && <tspan className="fill-orange">•</tspan>}
                </Fragment>
              ))}
            </textPath>
          </text>
        </svg>
        <span className="absolute inset-[23%] rounded-full border border-tint/10" />
        <span className="absolute inset-[30%] grid place-items-center rounded-full bg-brand-cta text-ink shadow-[var(--shadow-lift-orange)]">
          <HeartHandshake className="size-[46%]" strokeWidth={1.8} />
        </span>
      </div>
    </motion.div>
  );
}

/**
 * The support she received, set out as a record: who gave it, the amount,
 * and what it was for. Edged in the logo's colours, like the site's other
 * featured cards, in either theme.
 */
function SupportRecord() {
  const { amount, issuer, kind, caption } = ATHLETE.support;
  const [currency, figure] = [amount.slice(0, 1), amount.slice(1)];

  return (
    <motion.div
      {...reveal(0.08, 28)}
      className="mt-12 rounded-[1.6rem] bg-[image:var(--featured-edge)] p-px shadow-[var(--shadow-card)]"
    >
      <div className="relative overflow-hidden rounded-[calc(1.6rem-1px)] bg-[image:var(--featured-surface)] px-7 pt-6 pb-8 sm:px-9 sm:pb-9">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-tint/10 pb-4 font-display text-[0.6rem] font-semibold tracking-[0.24em] text-muted uppercase">
          <span>{issuer}</span>
          <span className="text-orange">{kind}</span>
        </div>

        <p className="tabular mt-7 font-display text-[clamp(3.6rem,13vw,6.2rem)] leading-[0.85] font-semibold tracking-[-0.055em] text-fg">
          <span className="sr-only">{amount}</span>
          <span aria-hidden>
            <span className="mr-[0.04em] align-[0.62em] text-[0.42em] tracking-normal text-orange">{currency}</span>
            {figure}
          </span>
        </p>

        <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-pretty text-muted">{caption}</p>
      </div>
    </motion.div>
  );
}

/** Her words, exactly as she gave them, within her story. */
function Testimonial() {
  return (
    <motion.figure {...reveal(0.06, 28)} className="relative mt-14 border-l-2 border-orange/70 pl-7 sm:pl-9">
      <span
        aria-hidden
        className="absolute -top-7 left-5 font-display text-[4.5rem] leading-none font-semibold text-orange/80 select-none sm:left-7"
      >
        &ldquo;
      </span>
      <blockquote className="pt-6 font-display text-[clamp(1.2rem,1.75vw,1.5rem)] leading-[1.42] font-medium tracking-[-0.012em] text-pretty text-fg">
        <p>{ATHLETE.quote}</p>
      </blockquote>
      <figcaption className="mt-6 flex flex-col gap-1.5 font-display text-[0.7rem] font-semibold tracking-[0.2em] uppercase sm:flex-row sm:items-center sm:gap-3">
        <span className="text-fg">&mdash; {ATHLETE.name}</span>
        <span aria-hidden className="hidden h-3 w-px bg-tint/25 sm:block" />
        <span className="text-muted">{ATHLETE.sports.join(" | ")}</span>
      </figcaption>
    </motion.figure>
  );
}
