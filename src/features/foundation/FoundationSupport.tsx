"use client";

import { motion } from "motion/react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { Sentence } from "@/features/foundation/Sentence";
import { SupportArt } from "@/features/foundation/SupportArt";
import { reveal } from "@/features/foundation/motion";
import {
  FOUNDATION_SECTIONS as SECTIONS,
  FOUNDATION_SUPPORT as SUPPORT,
  type SupportPillar,
} from "@/data/foundation";
import { cn } from "@/lib/utils";

/**
 * Where each card sits on the wide grid: wide and narrow alternating down
 * the two rows, so the four read as a set of different things rather than
 * four copies of one box. Each card's glow sits behind its drawing.
 */
const LAYOUT = [
  { span: "lg:col-span-7", glow: "rgb(var(--orange-rgb)/0.1)" },
  { span: "lg:col-span-5", glow: "rgb(var(--accent-rgb)/0.1)" },
  { span: "lg:col-span-5", glow: "rgb(var(--orange-rgb)/0.1)" },
  { span: "lg:col-span-7", glow: "rgb(var(--accent-rgb)/0.1)" },
];

/**
 * How the Foundation helps, in four cards, with an honest note up front:
 * what it can offer depends on what's available at the time.
 */
export function FoundationSupport() {
  return (
    <section
      id={SECTIONS.support}
      tabIndex={-1}
      aria-labelledby="support-heading"
      className="relative scroll-mt-20 pb-[var(--section-y)] outline-none!"
    >
      <Container>
        <div className="grid gap-8 border-t border-tint/10 pt-[var(--section-y)] lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <SectionLabel index="02">{SUPPORT.label}</SectionLabel>
            <motion.h2 id="support-heading" {...reveal(0.05)} className="display-lg mt-7 text-balance text-fg">
              <Sentence text={SUPPORT.heading} />
            </motion.h2>
          </div>
          <motion.p
            {...reveal(0.12)}
            className="max-w-md text-base leading-relaxed text-pretty text-muted lg:col-span-5 lg:justify-self-end lg:pb-1.5"
          >
            {SUPPORT.note}
          </motion.p>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-16 lg:grid-cols-12">
          {SUPPORT.pillars.map((pillar, i) => (
            <PillarCard key={pillar.id} pillar={pillar} index={i} layout={LAYOUT[i]} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

function PillarCard({
  pillar,
  index,
  layout,
}: {
  pillar: SupportPillar;
  index: number;
  layout: (typeof LAYOUT)[number];
}) {
  return (
    <motion.li {...reveal((index % 2) * 0.1, 32)} className={layout.span}>
      <article
        className={cn(
          "group relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-[1.6rem] border border-tint/10 bg-tile p-7 sm:p-9",
          "shadow-[var(--shadow-tile)] transition-[translate,border-color,box-shadow] duration-500 ease-out",
          "hover:-translate-y-1 hover:border-orange/35 hover:shadow-[var(--shadow-tile-hover)]",
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full opacity-70 transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: `radial-gradient(closest-side, ${layout.glow}, transparent)` }}
        />

        <div className="relative flex items-start justify-between gap-6">
          <span className="tabular font-display text-[0.7rem] font-semibold tracking-[0.2em] text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <SupportArt id={pillar.id} className="h-24 w-auto shrink-0 sm:h-32" />
        </div>

        <div className="relative mt-auto pt-10">
          <span
            aria-hidden
            className="block h-px w-8 bg-gradient-to-r from-orange to-transparent transition-[width] duration-500 ease-out group-hover:w-14"
          />
          <h3 className="mt-5 font-display text-[clamp(1.35rem,2vw,1.7rem)] leading-tight font-semibold tracking-[-0.02em] text-balance text-fg">
            {pillar.title}
          </h3>
          <p className="mt-3 max-w-[30rem] text-[0.98rem] leading-relaxed text-pretty text-muted">{pillar.body}</p>
        </div>
      </article>
    </motion.li>
  );
}
