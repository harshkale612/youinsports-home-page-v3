"use client";

import { useId } from "react";
import type { SupportPillar } from "@/data/foundation";
import { cn } from "@/lib/utils";

/*
 * One small drawing per way the Foundation helps. All four share one cast:
 * the athlete is the orange dot (the logo's "You"), and each drawing shows
 * what's around them. Hovering the card plays a short beat: a coin lands and
 * the athlete rises, links light up, the light brightens, the circle turns.
 *
 * Drawn in theme tokens (`tint`, `orange`, `accent`), so both themes get
 * their own ink. Purely visual: hidden from assistive tech.
 */

const EASE_OUT = "ease-[cubic-bezier(0.16,1,0.3,1)]";

function Athlete({ x, y, className }: { x: number; y: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <circle r={10} className="fill-orange/15" />
        <circle r={5.5} className="fill-orange" />
      </g>
    </g>
  );
}

/** Coin stacks, each taller than the last; another coin lands and the athlete rises. */
function FinancialArt() {
  const stacks = [
    { x: 14, coins: 2 },
    { x: 58, coins: 4 },
    { x: 102, coins: 6 },
  ];
  const coinY = (j: number) => 80 - j * 8.5;

  return (
    <>
      <path d="M4 89 H156" className="stroke-tint/15" strokeWidth={1.2} />
      {stacks.map((stack) => (
        <g key={stack.x}>
          {Array.from({ length: stack.coins }, (_, j) => (
            <rect
              key={j}
              x={stack.x}
              y={coinY(j)}
              width={40}
              height={6.5}
              rx={3.25}
              className="fill-bg stroke-tint/35"
              strokeWidth={1.2}
            />
          ))}
        </g>
      ))}
      {/* The coin that lands on the tallest stack. */}
      <rect
        x={102}
        y={coinY(6)}
        width={40}
        height={6.5}
        rx={3.25}
        className={cn(
          "fill-orange-soft stroke-orange opacity-0 transition-[opacity,translate] duration-700 -translate-y-3 group-hover:translate-y-0 group-hover:opacity-100",
          EASE_OUT,
        )}
        strokeWidth={1.2}
      />
      <Athlete
        x={122}
        y={coinY(6) - 9}
        className={cn("transition-[translate] duration-700 group-hover:-translate-y-2", EASE_OUT)}
      />
    </>
  );
}

const NODES = [
  { x: 18, y: 22 },
  { x: 140, y: 16 },
  { x: 24, y: 84 },
  { x: 138, y: 80 },
  { x: 82, y: 6 },
];
const HUB = { x: 80, y: 52 };

/** The athlete linked to the people around them; the links light up in turn. */
function ConnectionsArt() {
  return (
    <>
      {NODES.map((node) => (
        <path
          key={`${node.x}-${node.y}`}
          d={`M${HUB.x} ${HUB.y} L${node.x} ${node.y}`}
          className="stroke-tint/20"
          strokeWidth={1.2}
          strokeDasharray="2 4"
          strokeLinecap="round"
        />
      ))}
      {NODES.map((node, i) => (
        <path
          key={`lit-${node.x}-${node.y}`}
          d={`M${HUB.x} ${HUB.y} L${node.x} ${node.y}`}
          pathLength={1}
          className={cn(
            "stroke-accent transition-[stroke-dashoffset] duration-700 [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0]",
            EASE_OUT,
          )}
          style={{ transitionDelay: `${i * 70}ms` }}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      ))}
      {NODES.map((node, i) => (
        <circle
          key={`node-${node.x}-${node.y}`}
          cx={node.x}
          cy={node.y}
          r={4.5}
          className="fill-bg stroke-tint/40 transition-[stroke] duration-500 group-hover:stroke-accent"
          style={{ transitionDelay: `${150 + i * 70}ms` }}
          strokeWidth={1.3}
        />
      ))}
      <Athlete x={HUB.x} y={HUB.y} />
    </>
  );
}

/** The athlete in a pool of light, which brightens as the card is hovered. */
function VisibilityArt() {
  const beamId = useId();
  const rays = [-62, -34, 34, 62];

  return (
    <>
      <defs>
        <linearGradient id={beamId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" style={{ stopColor: "rgb(var(--orange-rgb))", stopOpacity: 0.05 }} />
          <stop offset="100%" style={{ stopColor: "rgb(var(--orange-rgb))", stopOpacity: 0.3 }} />
        </linearGradient>
      </defs>
      <path
        d="M70 0 H90 L128 86 H32 Z"
        fill={`url(#${beamId})`}
        className="opacity-60 transition-opacity duration-700 group-hover:opacity-100"
      />
      <ellipse cx={80} cy={88} rx={44} ry={6} className="fill-orange/15" />
      <path d="M70 0 H90" className="stroke-tint/40" strokeWidth={2} strokeLinecap="round" />
      {rays.map((angle, i) => (
        <path
          key={angle}
          d="M0 -15 V-22"
          transform={`translate(80 74) rotate(${angle})`}
          className={cn(
            "stroke-orange opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          )}
          style={{ transitionDelay: `${120 + i * 60}ms` }}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      ))}
      <Athlete x={80} y={74} />
    </>
  );
}

const RING = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
  // Rounded so the server's and the browser's trig can't disagree in the
  // last digit and fail hydration.
  return { x: Math.round((80 + Math.cos(angle) * 34) * 100) / 100, y: Math.round((50 + Math.sin(angle) * 34) * 100) / 100 };
});

/** The athlete at the centre of a circle of people, which turns as the card is hovered. */
function CommunityArt() {
  return (
    <>
      <g
        className={cn(
          "origin-center transition-[rotate] duration-[1400ms] [transform-box:fill-box] group-hover:rotate-45",
          EASE_OUT,
        )}
      >
        <circle cx={80} cy={50} r={34} fill="none" className="stroke-tint/15" strokeWidth={1.2} />
        {RING.map((member, i) => (
          <path
            key={`spoke-${i}`}
            d={`M80 50 L${member.x} ${member.y}`}
            className="stroke-tint/10 transition-[stroke] duration-700 group-hover:stroke-accent/50"
            strokeWidth={1}
          />
        ))}
        {RING.map((member, i) => (
          <circle
            key={`member-${i}`}
            cx={member.x}
            cy={member.y}
            r={4.5}
            className="fill-bg stroke-tint/40"
            strokeWidth={1.3}
          />
        ))}
      </g>
      <Athlete x={80} y={50} />
    </>
  );
}

const ART: Record<SupportPillar["id"], () => React.ReactNode> = {
  financial: FinancialArt,
  connections: ConnectionsArt,
  visibility: VisibilityArt,
  community: CommunityArt,
};

export function SupportArt({ id, className }: { id: SupportPillar["id"]; className?: string }) {
  const Art = ART[id];
  return (
    <svg viewBox="0 0 160 100" aria-hidden className={cn("overflow-visible", className)}>
      <Art />
    </svg>
  );
}
