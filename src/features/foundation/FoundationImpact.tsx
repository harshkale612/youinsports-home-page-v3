"use client";

import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { Sentence } from "@/features/foundation/Sentence";
import { EASE, goToSection, reveal } from "@/features/foundation/motion";
import { FOUNDATION_IMPACT as IMPACT, FOUNDATION_SECTIONS as SECTIONS } from "@/data/foundation";
import { cn } from "@/lib/utils";

/**
 * The difference support makes, told through the one confirmed example
 * rather than headline totals: Shraddha Kadu's $2,000, set very large on a
 * band a shade off the page, with rings spreading out from it (small acts,
 * bigger possibilities). The figure's digits rise into place; nothing is
 * counted up.
 */
export function FoundationImpact() {
  return (
    <section
      id={SECTIONS.impact}
      tabIndex={-1}
      aria-labelledby="impact-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-tint/10 bg-[var(--foundation-band)] py-[var(--section-y)] outline-none!"
    >
      <Container className="relative">
        <SectionLabel index="04">{IMPACT.label}</SectionLabel>
        <motion.h2 id="impact-heading" {...reveal(0.05)} className="display-lg mt-7 max-w-4xl text-balance">
          <span className="block text-fg">
            <Sentence text={IMPACT.heading[0]} />
          </span>{" "}
          <span className="block text-muted">
            <Sentence text={IMPACT.heading[1]} />
          </span>
        </motion.h2>

        <div className="mt-14 grid gap-10 border-t border-tint/10 pt-10 sm:mt-16 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pt-14">
          <div className="relative lg:col-span-7">
            <Ripples />
            <Figure />
          </div>

          <div className="relative lg:col-span-5 lg:pb-3">
            <motion.p
              {...reveal(0.1)}
              className="font-display text-[clamp(1.2rem,1.8vw,1.5rem)] leading-snug font-medium tracking-[-0.012em] text-pretty text-fg"
            >
              {IMPACT.caption}
            </motion.p>
            <motion.p {...reveal(0.16)} className="mt-5 max-w-md text-base leading-relaxed text-pretty text-muted">
              {IMPACT.note}
            </motion.p>
            <motion.a
              {...reveal(0.22)}
              href={`#${SECTIONS.athletes}`}
              onClick={(event) => goToSection(event, SECTIONS.athletes)}
              className="group mt-8 inline-flex items-center gap-2 font-display text-[0.66rem] font-semibold tracking-[0.2em] text-fg uppercase transition-colors duration-300 hover:text-orange-strong"
            >
              {IMPACT.storyLink}
              <ArrowUp
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </motion.a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * The figure, very large; its characters rise out of one slot in turn. The
 * slot watches for the viewport, not the characters: they start below the
 * slot's clip, where the browser counts them as out of view for good.
 */
function Figure() {
  const chars = IMPACT.figure.split("");

  return (
    <p className="tabular relative font-display text-[clamp(4.6rem,25vw,9rem)] leading-[0.8] font-semibold tracking-[-0.06em] text-fg sm:text-[clamp(8rem,22vw,12rem)] lg:text-[clamp(8rem,14vw,15.5rem)]">
      <span className="sr-only">{IMPACT.figure}</span>
      <motion.span
        aria-hidden
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="-mb-[0.08em] inline-flex overflow-hidden pt-[0.04em] pb-[0.08em]"
      >
        {chars.map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { y: "110%" },
              shown: { y: 0, transition: { duration: 1.1, ease: EASE, delay: 0.1 + i * 0.07 } },
            }}
            className={cn(
              "inline-block",
              // The currency sign sits small and high, in the brand orange.
              i === 0 && "mr-[0.04em] self-start pt-[0.14em] text-[0.4em] leading-none tracking-normal text-orange",
            )}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </p>
  );
}

/**
 * Rings spreading out from the figure and fading: one act of support, and
 * how far it can reach. CSS keyframes, so they cost nothing on the main
 * thread; with reduced motion they hold still as a set of concentric rings.
 */
function Ripples() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-[12%] -z-10 size-[30rem] -translate-x-1/2 -translate-y-1/2 sm:size-[44rem] lg:size-[52rem]"
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="foundation-ripple absolute inset-0 rounded-full border border-orange/30"
          style={{ animationDelay: `${-i * 2}s`, scale: 0.28 + i * 0.24, opacity: 0.55 - i * 0.12 }}
        />
      ))}
    </div>
  );
}
