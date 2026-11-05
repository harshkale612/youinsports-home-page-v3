"use client";

import { motion } from "motion/react";
import { Dumbbell, HeartPulse, Megaphone, Trophy, type LucideIcon } from "lucide-react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { SportsRibbon } from "@/features/about/SportsRibbon";
import { EASE, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** The four ways people live sport, from the section's own sentence. */
const WAYS: { verb: string; line: string; icon: LucideIcon }[] = [
  { verb: "Compete", line: "Match days, trials and tournaments.", icon: Trophy },
  { verb: "Train", line: "Early sessions and every rep after.", icon: Dumbbell },
  { verb: "Cheer", line: "From the stands and the sidelines.", icon: Megaphone },
  { verb: "Live it", line: "Sport as part of every day.", icon: HeartPulse },
];

/**
 * Where the kit comes from: YouInSports is a sports community before it is a
 * shop. The section names the ways people take part — no member counts, no
 * claims — points back into the platform, and ends on the ribbon of every
 * sport on it, shared with the About page.
 */
export function CommunitySection() {
  return (
    <section aria-labelledby="community-title" className="relative overflow-hidden pt-[var(--section-y)]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div {...REVEAL} className="lg:col-span-7">
            <SectionLabel index="04">Community</SectionLabel>
            <h2 id="community-title" className={cn(TYPE.section, "mt-6")}>
              More than a brand.
              <span className="block">
                <span className="text-brand">A sports community</span>
                <span className="text-accent">.</span>
              </span>
            </h2>
          </motion.div>
          <motion.p
            {...REVEAL}
            transition={{ ...REVEAL.transition, delay: 0.1 }}
            className={cn(TYPE.body, "max-w-[46ch] lg:col-span-5 lg:pb-2")}
          >
            Whether you&apos;re competing, training, cheering, or simply living your love for sports,
            YouInSports brings the community together.
          </motion.p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:gap-4 lg:grid-cols-4">
          {WAYS.map(({ verb, line, icon: Icon }, i) => (
            <motion.li
              key={verb}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.07 }}
              className="group flex min-h-48 flex-col justify-between rounded-3xl border border-tint/[0.08] bg-tile p-5 shadow-[var(--shadow-tile)] transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-orange/30 hover:shadow-[var(--shadow-tile-hover)] sm:min-h-56 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className={cn(TYPE.label, "tabular")}>{String(i + 1).padStart(2, "0")}</span>
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className="size-5 text-accent transition-colors duration-500 group-hover:text-orange-strong"
                />
              </div>
              <div>
                <p className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-display leading-none font-bold tracking-[-0.035em] text-fg uppercase">
                  {verb}
                </p>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-muted">{line}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <motion.div {...REVEAL} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-12">
          <ButtonLink
            href="/"
            size="lg"
            showArrow
            onClick={() => trackEvent("merch_cta_clicked", { target: "journey", from: "community" })}
          >
            Start your athlete journey
          </ButtonLink>
          <ButtonLink
            href="/about"
            size="lg"
            variant="secondary"
            onClick={() => trackEvent("merch_cta_clicked", { target: "about", from: "community" })}
          >
            About YouInSports
          </ButtonLink>
        </motion.div>
      </Container>

      <div className="mt-[var(--section-y)]">
        <SportsRibbon />
      </div>
    </section>
  );
}
