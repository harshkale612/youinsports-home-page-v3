"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { Sentence } from "@/features/foundation/Sentence";
import { EASE, reveal } from "@/features/foundation/motion";
import { FOUNDATION_CTA as CTA, FOUNDATION_SECTIONS as SECTIONS } from "@/data/foundation";
import { SUPPORT_EMAIL } from "@/data/contact";
import { trackEvent } from "@/lib/analytics";

/**
 * The way forward: tell us about an athlete (the Contact page), or explore
 * the rest of YouInSports. The real support address sits underneath for
 * anyone who'd rather write directly. There's no donation ask, because the
 * site has no way to take donations.
 *
 * Behind it, a wide arc in the logo's colours rises from the foot of the
 * page, the mission's bridge grown into a horizon, and is drawn on as the
 * section comes into view.
 */
export function FoundationCta() {
  return (
    <section
      id={SECTIONS.connect}
      tabIndex={-1}
      aria-labelledby="connect-heading"
      className="relative isolate scroll-mt-20 overflow-hidden pt-[var(--section-y)] pb-[calc(var(--section-y)+8rem)] outline-none! sm:pb-[calc(var(--section-y)+10rem)]"
    >
      <Horizon />

      <Container className="relative text-center">
        <motion.p
          {...reveal()}
          className="inline-flex items-center gap-3 font-display text-[0.68rem] font-semibold tracking-[0.3em] text-accent uppercase"
        >
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-accent" />
          {CTA.label}
          <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-accent" />
        </motion.p>

        <motion.h2 id="connect-heading" {...reveal(0.08)} className="display-lg mx-auto mt-7 max-w-4xl text-balance text-fg">
          <Sentence text={CTA.heading} />
        </motion.h2>

        <motion.p
          {...reveal(0.16)}
          className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted"
        >
          {CTA.body}
        </motion.p>

        <motion.div
          {...reveal(0.24)}
          className="mt-11 flex flex-col items-stretch justify-center gap-3 min-[460px]:flex-row min-[460px]:items-center"
        >
          <ButtonLink
            href={CTA.primary.href}
            size="lg"
            magnetic
            showArrow
            className="w-full rounded-full! min-[460px]:w-auto"
            onClick={() => trackEvent("foundation_cta_clicked", { target: "contact", from: "closing" })}
          >
            {CTA.primary.label}
          </ButtonLink>
          <ButtonLink
            href={CTA.secondary.href}
            variant="secondary"
            size="lg"
            className="rounded-full!"
            onClick={() => trackEvent("foundation_cta_clicked", { target: "explore", from: "closing" })}
          >
            {CTA.secondary.label}
          </ButtonLink>
        </motion.div>

        <motion.p {...reveal(0.3)} className="mt-9 text-[0.9rem] text-muted">
          Prefer to write directly?{" "}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            onClick={() => trackEvent("foundation_cta_clicked", { target: "email", from: "closing" })}
            className="text-muted underline decoration-orange/50 underline-offset-4 transition-colors hover:text-orange-strong"
          >
            {SUPPORT_EMAIL}
          </a>
        </motion.p>
      </Container>
    </section>
  );
}

/**
 * A wide arc rising from the foot of the section, with a sunrise glow under
 * its crown. Never narrower than 64rem, so on phones the gentle middle of the
 * arc spans the screen.
 */
function Horizon() {
  const gradientId = useId();
  const arc = "M0 200 A 1400 1400 0 0 1 1400 200";

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex justify-center">
      <div className="absolute -bottom-40 left-1/2 h-[30rem] w-[min(120%,72rem)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--orange-rgb)/calc(0.18*var(--glow))),rgb(var(--accent-rgb)/calc(0.05*var(--glow)))_55%,transparent)]" />
      <svg viewBox="0 0 1400 200" className="relative block h-auto w-[max(100%,64rem)] max-w-none shrink-0 overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" style={{ stopColor: "var(--brand-orange)", stopOpacity: 0 }} />
            <stop offset="24%" style={{ stopColor: "var(--brand-orange)" }} />
            <stop offset="76%" style={{ stopColor: "var(--brand-blue)" }} />
            <stop offset="100%" style={{ stopColor: "var(--brand-blue)", stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        <path d={arc} fill="none" className="stroke-tint/10" strokeWidth={1} />
        <motion.path
          d={arc}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={1.75}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: EASE, delay: 0.2 }}
        />
      </svg>
    </div>
  );
}
