"use client";

import { useEffect, useRef, useState } from "react";
import type { MedalScene, MedalSlot } from "@/scenes/medal/MedalScene";
import { HEART_HANDSHAKE } from "@/scenes/medal/emblem";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

export type MedalStatus = "loading" | "ready" | "failed";

/**
 * The hero's 3D medal (`MedalScene`), on a canvas behind the hero's copy
 * that covers the medal's part of the hero, from the very top, so its ribbon
 * runs up behind the navigation. A pool of light (`.medal-halo`) sits under
 * it, in CSS.
 *
 * Where it hangs comes from `slot`, an empty element in the hero's layout:
 * the medal is fitted inside it, and pointer events on it grab the medal.
 * Dragging or swiping across the medal spins it, a mouse brushing past sets
 * it turning, and scrolling gives it a bounce. The view leans towards the
 * mouse.
 *
 * three.js loads with the scene rather than with the page, so the headline
 * paints first and the canvas fades in once its first frame is drawn.
 * Frames only run while the hero is on screen. The canvas is created per
 * mount, not rendered by React, so a remount always gets a fresh WebGL
 * context.
 */
export function HeroMedal({
  slot,
  onStatus,
  onSpin,
  className,
}: {
  slot: React.RefObject<HTMLDivElement | null>;
  onStatus?: (status: MedalStatus) => void;
  /** The first time someone spins it by hand. */
  onSpin?: () => void;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<MedalStatus>("loading");
  const reducedMotion = usePrefersReducedMotion();
  const callbacks = useRef({ onStatus, onSpin });
  useEffect(() => {
    callbacks.current = { onStatus, onSpin };
  });

  useEffect(() => {
    const host = hostRef.current;
    const halo = haloRef.current;
    const target = slot.current;
    if (!host || !halo || !target) return;

    let cancelled = false;
    let teardown = () => {};
    const report = (next: MedalStatus) => {
      setStatus(next);
      callbacks.current.onStatus?.(next);
    };

    // Without WebGL there's no point fetching three.js: go straight to the
    // flat medal. The lettering on the medal is set in the display face, so
    // wait for that too.
    const load = hasWebGL()
      ? Promise.all([import("@/scenes/medal/MedalScene"), document.fonts?.ready])
      : Promise.reject(new Error("WebGL is unavailable"));
    load
      .then(([{ MedalScene }]) => {
        if (cancelled) return;

        const canvas = document.createElement("canvas");
        canvas.className = "block size-full";
        host.appendChild(canvas);

        let scene: MedalScene;
        try {
          scene = new MedalScene(canvas, {
            reducedMotion,
            fontFamily:
              getComputedStyle(document.body).getPropertyValue("--font-geist").trim() || "system-ui, sans-serif",
            detail: window.innerWidth < 768 ? "low" : "high",
            onReady: () => report("ready"),
          });
        } catch {
          canvas.remove();
          report("failed");
          return;
        }

        // The canvas covers only the medal's part of the hero, since every
        // pixel of it is drawn every frame: beside the copy, from half a slot
        // to the medal's left to the edge, full height; above it, the full
        // width down to just below the medal.
        const section = host.parentElement ?? host;
        const beside = window.matchMedia("(min-width: 1024px)");
        const measure = () => {
          const area = section.getBoundingClientRect();
          const box = target.getBoundingClientRect();
          const left = beside.matches ? Math.max(0, Math.round(box.left - area.left - box.width / 2)) : 0;
          const width = Math.round(area.width - left);
          const height = beside.matches ? Math.round(area.height) : Math.round(Math.min(area.height, box.bottom - area.top + 48));
          host.style.left = `${left}px`;
          host.style.width = `${width}px`;
          host.style.height = `${height}px`;

          const fit = fitMedal(box, { left: area.left + left, top: area.top });
          scene.resize(width, height);
          scene.setSlot(fit);
          // The light it hangs in, centred on it (the halo spans the hero).
          halo.style.setProperty("--medal-x", `${fit.x + left}px`);
          halo.style.setProperty("--medal-y", `${fit.y}px`);
          halo.style.setProperty("--medal-r", `${fit.radius}px`);
          // Where the medal's foot is within the slot, for what sits under it.
          target.style.setProperty("--medal-foot", `${fit.y - (box.top - area.top) + fit.radius}px`);
        };
        measure();
        const resizer = new ResizeObserver(measure);
        resizer.observe(section);
        resizer.observe(target);
        beside.addEventListener("change", measure);

        let onScreen = false;
        const sync = () => scene.setRunning(onScreen && document.visibilityState === "visible");
        const visibility = new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          sync();
        });
        visibility.observe(host);
        document.addEventListener("visibilitychange", sync);

        const local = (event: PointerEvent) => {
          const frame = host.getBoundingClientRect();
          return { x: event.clientX - frame.left, y: event.clientY - frame.top, frame };
        };

        let dragging = false;
        let spun = false;
        const onHover = (event: PointerEvent) => {
          if (event.pointerType !== "mouse" || dragging) return;
          const { x, y, frame } = local(event);
          if (x < 0 || y < 0 || x > frame.width || y > frame.height) {
            scene.leave();
            target.style.cursor = "";
            return;
          }
          scene.hover(x, y);
          target.style.cursor = !reducedMotion && scene.hits(x, y) ? "grab" : "";
        };
        const onGrab = (event: PointerEvent) => {
          const { x, y } = local(event);
          if (!scene.grab(x, y)) return;
          dragging = true;
          target.setPointerCapture(event.pointerId);
          target.style.cursor = "grabbing";
          if (!spun) {
            spun = true;
            callbacks.current.onSpin?.();
          }
        };
        const onDrag = (event: PointerEvent) => {
          if (dragging) scene.drag(local(event).x);
        };
        const onRelease = () => {
          if (!dragging) return;
          dragging = false;
          scene.release();
          target.style.cursor = "grab";
        };
        window.addEventListener("pointermove", onHover, { passive: true });
        target.addEventListener("pointerdown", onGrab);
        target.addEventListener("pointermove", onDrag);
        target.addEventListener("pointerup", onRelease);
        target.addEventListener("pointercancel", onRelease);
        target.addEventListener("lostpointercapture", onRelease);

        let lastScroll = window.scrollY;
        const onScroll = () => {
          const y = window.scrollY;
          scene.nudge(y - lastScroll);
          lastScroll = y;
        };
        window.addEventListener("scroll", onScroll, { passive: true });

        // The theme switches by one attribute on <html>; redraw if nothing's animating.
        const theme = new MutationObserver(() => scene.redraw());
        theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

        teardown = () => {
          resizer.disconnect();
          beside.removeEventListener("change", measure);
          visibility.disconnect();
          theme.disconnect();
          document.removeEventListener("visibilitychange", sync);
          window.removeEventListener("pointermove", onHover);
          window.removeEventListener("scroll", onScroll);
          target.removeEventListener("pointerdown", onGrab);
          target.removeEventListener("pointermove", onDrag);
          target.removeEventListener("pointerup", onRelease);
          target.removeEventListener("pointercancel", onRelease);
          target.removeEventListener("lostpointercapture", onRelease);
          target.style.cursor = "";
          scene.dispose();
          canvas.remove();
        };
      })
      .catch(() => {
        if (!cancelled) report("failed");
      });

    return () => {
      cancelled = true;
      teardown();
    };
  }, [reducedMotion, slot]);

  const shown = status === "ready" ? "opacity-100" : "opacity-0";
  return (
    <>
      <div
        ref={haloRef}
        aria-hidden
        className={cn("medal-halo pointer-events-none absolute inset-0 transition-opacity duration-[1600ms] ease-out", shown)}
      />
      <div
        ref={hostRef}
        aria-hidden
        className={cn(
          // Placed and sized from the slot once the scene starts (see `measure`).
          // The navigation is see-through at the top of the page, so the canvas
          // fades in from under it rather than running across its buttons.
          "medal-stage pointer-events-none absolute top-0 left-0 transition-opacity duration-[1200ms] ease-out",
          shown,
          className,
        )}
      />
    </>
  );
}

/**
 * The medal's circle within its slot, relative to the canvas at `frame`: a
 * little below the slot's middle, so the ribbon has room above it, and never
 * larger than reads well.
 */
function fitMedal(box: DOMRect, frame: { left: number; top: number }): MedalSlot {
  return {
    x: box.left - frame.left + box.width / 2,
    y: box.top - frame.top + box.height * 0.56,
    radius: Math.min(box.width * 0.34, box.height * 0.32, 215),
  };
}

/** Whether this browser can draw WebGL at all. The test context is released straight away. */
function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

/** The ribbon's stripes, as shares of its width: the brand's orange, white pinstripes, a blue centre. */
const RIBBON_STRIPES: [from: number, to: number, color: string][] = [
  [0, 0.34, "#f06b28"],
  [0.34, 0.38, "#f5f0e6"],
  [0.38, 0.62, "#2c8fe3"],
  [0.62, 0.66, "#f5f0e6"],
  [0.66, 1, "#f06b28"],
];

/**
 * One strip of the flat medal's ribbon, from its top edge (`top`, left to
 * right, at y 0) down to its bottom edge (`bottom`, at y 118), striped
 * along its length.
 */
function FlatStrip({ top, bottom }: { top: [number, number]; bottom: [number, number] }) {
  const at = ([a, b]: [number, number], share: number) => a + (b - a) * share;
  return RIBBON_STRIPES.map(([from, to, color]) => (
    <path
      key={from}
      fill={color}
      d={`M${at(top, from)} 0H${at(top, to)}L${at(bottom, to)} 118H${at(bottom, from)}Z`}
    />
  ));
}

/**
 * Without WebGL: the same medal, flat. Gold with its rim and the
 * Foundation's mark, hung on the striped ribbon.
 */
export function FlatMedal() {
  return (
    <svg viewBox="0 0 200 260" aria-hidden className="absolute inset-0 m-auto h-[88%] w-auto">
      <defs>
        <radialGradient id="flat-medal-gold" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffe6a6" />
          <stop offset="0.55" stopColor="#e2a744" />
          <stop offset="1" stopColor="#9a6419" />
        </radialGradient>
      </defs>
      <FlatStrip top={[58, 88]} bottom={[88, 110]} />
      <FlatStrip top={[112, 142]} bottom={[90, 112]} />
      <circle cx="100" cy="124" r="10" fill="none" stroke="#c88d2e" strokeWidth="4.5" />
      <circle cx="100" cy="190" r="62" fill="url(#flat-medal-gold)" />
      <circle cx="100" cy="190" r="55" fill="none" stroke="#fff3cf" strokeOpacity="0.45" strokeWidth="2" />
      <g transform="translate(76 166) scale(2)">
        <path
          d={HEART_HANDSHAKE}
          fill="none"
          stroke="#8c5a14"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
