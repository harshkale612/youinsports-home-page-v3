"use client";

import { useEffect, useId, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent } from "motion/react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { Sentence } from "@/features/foundation/Sentence";
import { EASE, reveal } from "@/features/foundation/motion";
import { FOUNDATION_MISSION as MISSION, FOUNDATION_SECTIONS as SECTIONS } from "@/data/foundation";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/**
 * Why the Foundation exists: the heading and its two paragraphs as an
 * editorial spread, then the gap those paragraphs describe, drawn out.
 */
export function FoundationMission() {
  return (
    <section
      id={SECTIONS.mission}
      tabIndex={-1}
      aria-labelledby="mission-heading"
      className="relative scroll-mt-20 py-[var(--section-y)] outline-none!"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-6 xl:col-span-5">
            <SectionLabel index="01">{MISSION.label}</SectionLabel>
            <motion.h2 id="mission-heading" {...reveal(0.05)} className="display-lg mt-7 text-balance text-fg">
              <Sentence text={MISSION.heading} />
            </motion.h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <motion.p
              {...reveal(0.1)}
              className="font-display text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.3] font-medium tracking-[-0.015em] text-pretty text-fg"
            >
              {MISSION.lead}
            </motion.p>
            {MISSION.body.map((paragraph, i) => (
              <motion.p
                key={i}
                {...reveal(0.16 + i * 0.06)}
                className="mt-6 text-base leading-relaxed text-pretty text-muted md:text-[1.08rem]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

        <GapDiagram />
      </Container>
    </section>
  );
}

/**
 * "Talent alone is not always enough": what athletes bring on one side, what
 * they also need on the other, and the Foundation as the bridge between.
 *
 * As it comes into view the bridge is drawn across the gap behind an orange
 * dot (the athlete, as in the logo's "You"), which lands on the blue one on
 * the far side. The lists either side are the mission's own words. With
 * reduced motion the bridge is simply there.
 */
function GapDiagram() {
  const { bring, need, bridge, gapLabel } = MISSION.gap;

  return (
    <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-28 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,1fr)] md:items-end md:gap-x-6 lg:gap-x-10">
      <GapList {...bring} dot="orange" className="md:order-1 md:pb-2 md:text-right" delay={0.1} />

      <div className="relative order-first col-span-2 md:order-2 md:col-span-1">
        <motion.p
          {...reveal(0.5, 10)}
          className="absolute top-0 left-1/2 -translate-x-1/2 font-display text-[0.6rem] font-semibold tracking-[0.24em] whitespace-nowrap text-orange uppercase"
        >
          {bridge}
        </motion.p>
        <Bridge />
        <p className="mt-3 text-center font-display text-[0.58rem] font-semibold tracking-[0.24em] text-muted uppercase">
          {gapLabel}
        </p>
      </div>

      <GapList {...need} dot="blue" className="text-right md:order-3 md:pb-2 md:text-left" delay={0.2} />
    </div>
  );
}

function GapList({
  title,
  items,
  dot,
  className,
  delay,
}: {
  title: string;
  items: string[];
  dot: "orange" | "blue";
  className?: string;
  delay: number;
}) {
  return (
    <motion.div {...reveal(delay)} className={className}>
      <p className="inline-flex items-center gap-2 font-display text-[0.56rem] font-semibold tracking-[0.2em] whitespace-nowrap text-muted uppercase sm:text-[0.6rem] sm:tracking-[0.24em]">
        <span aria-hidden className={cn("size-1.5 rounded-full", dot === "orange" ? "bg-orange" : "bg-accent")} />
        {title}
      </p>
      <ul className="mt-4 space-y-1">
        {items.map((item) => (
          <li
            key={item}
            className="font-display text-[clamp(1.1rem,2.2vw,1.6rem)] leading-tight font-semibold tracking-[-0.02em] text-fg"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/** Where the bridge starts and lands, on the 600 × 170 drawing. */
const FROM = { x: 170, y: 150 };
const TO = { x: 430, y: 150 };
const ARC = `M${FROM.x} ${FROM.y} C ${FROM.x + 60} 20, ${TO.x - 60} 20, ${TO.x} ${TO.y}`;

function Bridge() {
  const gradientId = useId();
  const ref = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reducedMotion = usePrefersReducedMotion();
  // How far across the bridge is drawn, 0–1. The dot rides its leading end.
  const progress = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      progress.set(1);
      return;
    }
    const controls = animate(progress, 1, { duration: 1.9, ease: EASE, delay: 0.25 });
    return () => controls.stop();
  }, [inView, reducedMotion, progress]);

  useMotionValueEvent(progress, "change", (value) => {
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!path || !dot) return;
    const point = path.getPointAtLength(value * path.getTotalLength());
    dot.setAttribute("transform", `translate(${point.x} ${point.y})`);
  });

  return (
    <svg ref={ref} viewBox="0 0 600 170" aria-hidden className="block h-auto w-full overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1={FROM.x} x2={TO.x} y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--brand-orange)" }} />
          <stop offset="100%" style={{ stopColor: "var(--brand-blue)" }} />
        </linearGradient>
      </defs>

      {/* The ground either side, and the gap between. */}
      <path d={`M0 ${FROM.y} H${FROM.x}`} className="stroke-tint/25" strokeWidth={1.5} />
      <path d={`M${TO.x} ${TO.y} H600`} className="stroke-tint/25" strokeWidth={1.5} />
      <path
        d={`M${FROM.x + 12} ${FROM.y} H${TO.x - 12}`}
        className="stroke-tint/20"
        strokeWidth={1.5}
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <path d={`M${FROM.x} ${FROM.y} v14 M${TO.x} ${TO.y} v14`} className="stroke-tint/25" strokeWidth={1.5} />

      {/* The bridge. */}
      <motion.path
        ref={pathRef}
        d={ARC}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={3}
        strokeLinecap="round"
        style={{ pathLength: progress }}
      />

      {/* Where it lands: opportunity, an open ring in the accent blue that
          the athlete comes to rest in. */}
      <circle cx={TO.x} cy={TO.y} r={12} className="fill-accent/10 stroke-accent" strokeWidth={1.5} />

      {/* The athlete, crossing. */}
      <g ref={dotRef} transform={`translate(${FROM.x} ${FROM.y})`}>
        <circle r={9.5} className="fill-orange/20" />
        <circle r={5.5} className="fill-orange" />
      </g>
    </svg>
  );
}
