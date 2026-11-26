"use client";

import { motion } from "motion/react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { FoundationPhoto } from "@/features/foundation/FoundationPhoto";
import { Sentence } from "@/features/foundation/Sentence";
import { EASE, reveal } from "@/features/foundation/motion";
import { FOUNDER, FOUNDATION_SECTIONS as SECTIONS } from "@/data/foundation";

/**
 * The person behind the vision: the heading and his introduction on the
 * left, his portrait on the right in a halo of the brand blue with a glass
 * name plate set on it, and his words set large, like a pull quote in a
 * magazine profile.
 *
 * On phones it reads heading, portrait, introduction, quote.
 */
export function FounderSection() {
  return (
    <section
      id={SECTIONS.founder}
      tabIndex={-1}
      aria-labelledby="founder-heading"
      className="relative scroll-mt-20 overflow-hidden py-[var(--section-y)] outline-none!"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-[20%] -right-96 size-[56rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent-rgb)/calc(0.08*var(--glow))),transparent)]"
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12">
          <div className="lg:col-span-7">
            <SectionLabel index="05">{FOUNDER.label}</SectionLabel>
            <motion.h2 id="founder-heading" {...reveal(0.05)} className="display-lg mt-7 text-balance text-fg">
              <Sentence text={FOUNDER.heading} />
            </motion.h2>
          </div>

          <div className="mx-auto w-full max-w-[34rem] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:pt-3">
            <FoundationPhoto
              id="founderPortrait"
              as="figure"
              accent="blue"
              // The photograph is nearly square, so filling the tall frame draws
              // it about 1.45 times the frame's width.
              sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50rem, 130vw"
              className="aspect-4/5"
            >
              <NamePlate />
            </FoundationPhoto>
          </div>

          <div className="lg:col-span-7">
            <motion.p
              {...reveal(0.08)}
              className="max-w-2xl text-base leading-relaxed text-pretty text-muted md:text-[1.08rem]"
            >
              {FOUNDER.intro}
            </motion.p>

            <motion.figure {...reveal(0.12, 28)} className="mt-12 lg:mt-16">
              <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.45rem)] leading-[1.22] font-medium tracking-[-0.022em] text-pretty text-fg">
                {/* The opening mark hangs in the margin, so the quote's
                    first letter lines up with the text above it. */}
                <p className="-indent-[0.42em]">
                  <span aria-hidden className="text-orange">
                    &ldquo;
                  </span>
                  {FOUNDER.quote}
                  <span aria-hidden className="text-orange">
                    &rdquo;
                  </span>
                </p>
              </blockquote>
              <figcaption className="mt-8 font-display text-[0.7rem] font-semibold tracking-[0.2em] uppercase">
                <span className="text-fg">&mdash; {FOUNDER.name},</span>{" "}
                <span className="text-muted">{FOUNDER.role}</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * His name and title on a pane of glass set into the foot of the portrait.
 * It slides up once the photograph has opened, and its blue rule grows
 * beside it.
 */
function NamePlate() {
  return (
    <motion.figcaption
      variants={{
        hidden: { opacity: 0, y: 18 },
        shown: { opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.9, ease: EASE } },
      }}
      className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-stretch gap-3.5 rounded-[1.35rem] border border-[var(--glass-border)] bg-[var(--glass-bg)] py-3.5 pr-6 pl-4 shadow-[var(--glass-shadow)] backdrop-blur-xl sm:bottom-4 sm:left-4 sm:max-w-[calc(100%-2rem)] sm:gap-4 sm:py-4 sm:pr-7 sm:pl-5"
    >
      <motion.span
        aria-hidden
        variants={{
          hidden: { scaleY: 0 },
          shown: { scaleY: 1, transition: { delay: 1.15, duration: 0.8, ease: EASE } },
        }}
        className="w-[3px] shrink-0 origin-bottom rounded-full bg-gradient-to-t from-accent to-accent/40"
      />
      <span className="flex min-w-0 flex-col gap-1.5">
        <span className="font-display text-lg leading-tight font-semibold tracking-[-0.015em] text-fg sm:text-xl">
          {FOUNDER.name}
        </span>
        <span className="font-display text-[0.6rem] leading-snug font-semibold tracking-[0.2em] text-muted uppercase">
          {FOUNDER.role}, {FOUNDER.company}
        </span>
      </span>
    </motion.figcaption>
  );
}
