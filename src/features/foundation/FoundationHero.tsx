"use client";

import { Fragment, useRef, useState } from "react";
import { ArrowDown, MoveHorizontal } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { FlatMedal, HeroMedal, type MedalStatus } from "@/features/foundation/HeroMedal";
import { delay, goToSection } from "@/features/foundation/motion";
import { FOUNDATION_HERO as HERO, FOUNDATION_SECTIONS as SECTIONS } from "@/data/foundation";
import { useHasFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** The headline word by word; its full stop is set in the accent on its own. */
const WORDS = HERO.headline.replace(/\.$/, "").split(" ");

/** The page at a glance, along the foot of the hero (from `lg`). */
const ON_THIS_PAGE = [
  { id: SECTIONS.mission, label: "Our mission" },
  { id: SECTIONS.support, label: "How we help" },
  { id: SECTIONS.athletes, label: "Shraddha Kadu" },
  { id: SECTIONS.impact, label: "Impact" },
  { id: SECTIONS.founder, label: "Our founder" },
];

/**
 * The Foundation's opening: the headline, the promise and the two ways in
 * on the left, and on the right a gold medal in 3D, hung on a ribbon in the
 * brand's stripes (`HeroMedal`). It's lowered into view, turning, sways in
 * its own light while gold dust rises around it, and can be spun by hand.
 * On phones and tablets it hangs above the copy.
 *
 * Entrance (CSS, so it plays from the server's HTML): the headline rises word
 * by word and "Rise" lands last with a little lift, while the medal comes
 * down. With reduced motion everything is simply there, the medal at rest.
 */
export function FoundationHero() {
  const slot = useRef<HTMLDivElement>(null);
  const [medal, setMedal] = useState<MedalStatus>("loading");
  const [spun, setSpun] = useState(false);
  const finePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  function onCta(event: React.MouseEvent, target: string) {
    trackEvent("foundation_cta_clicked", { target, from: "hero" });
    goToSection(event, target);
  }

  return (
    <section
      aria-labelledby="foundation-heading"
      className="relative isolate flex flex-col overflow-hidden pt-[4.75rem] sm:pt-20 lg:min-h-svh lg:pt-24"
    >
      <HeroLight />
      <HeroMedal slot={slot} onStatus={setMedal} onSpin={() => setSpun(true)} />

      <Container className="relative grid flex-1 items-center gap-4 pb-16 sm:gap-6 sm:pb-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:pb-12 xl:gap-16">
        {/* Where the medal hangs: above the copy on phones and tablets,
            beside it from `lg`. The medal itself is drawn on the canvas
            behind; this holds its place and takes the pointer, letting
            vertical swipes through to scroll the page. */}
        <div
          ref={slot}
          aria-hidden
          className="relative h-[min(88vw,24rem)] touch-pan-y select-none sm:h-[27rem] lg:order-last lg:h-full lg:min-h-[32rem] lg:self-stretch"
        >
          {medal === "failed" && <FlatMedal />}
          <SpinHint shown={medal === "ready" && !spun && !reducedMotion} touch={!finePointer} />
        </div>

        <div className="max-w-[46rem]">
          <p
            className="store-fade-up flex items-center gap-3 font-display text-[0.68rem] font-semibold tracking-[0.3em] text-orange uppercase"
            style={delay(0.05)}
          >
            <span
              aria-hidden
              className="store-draw h-px w-8 bg-gradient-to-r from-transparent to-orange"
              style={delay(0.1)}
            />
            {HERO.eyebrow}
          </p>

          <h1
            id="foundation-heading"
            className="mt-7 font-display text-[clamp(2.65rem,12.4vw,4.6rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance text-fg sm:text-[clamp(3.6rem,8.8vw,5.8rem)] lg:text-[clamp(3.4rem,6.1vw,6.6rem)]"
          >
            <span className="sr-only">{HERO.headline}</span>
            <span aria-hidden>
              {WORDS.map((word, i) => {
                const last = i === WORDS.length - 1;
                return (
                  <Fragment key={i}>
                    {/* Each word rises out of its own slot; the padding gives
                        descenders room inside the clip. */}
                    <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom">
                      <span
                        className="store-rise inline-block"
                        style={
                          last
                            ? {
                                ...delay(0.2 + i * 0.055),
                                animationDuration: "1.2s",
                                animationTimingFunction: "cubic-bezier(0.34, 1.4, 0.64, 1)",
                              }
                            : delay(0.2 + i * 0.055)
                        }
                      >
                        <span className={cn(word === HERO.highlight && "text-brand")}>{word}</span>
                        {last && <span className="text-accent">.</span>}
                      </span>
                    </span>
                    {!last && " "}
                  </Fragment>
                );
              })}
            </span>
          </h1>

          <p
            className="store-fade-up mt-8 max-w-[35rem] text-pretty text-[1.05rem] leading-relaxed text-muted md:text-lg"
            style={delay(0.62)}
          >
            <span className="font-medium text-fg">{HERO.lead.opening}</span> {HERO.lead.rest}
          </p>

          <div
            className="store-fade-up mt-10 flex flex-col gap-3 min-[460px]:flex-row min-[460px]:flex-wrap min-[460px]:items-center"
            style={delay(0.74)}
          >
            {/* `rounded-full!` keeps the pill shape on keyboard focus, where
                the site's global `:focus-visible` rule would square it off. */}
            <ButtonLink
              href={`#${SECTIONS.athletes}`}
              size="lg"
              className="rounded-full!"
              onClick={(event) => onCta(event, SECTIONS.athletes)}
            >
              {HERO.primaryCta}
              <ArrowDown
                className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink
              href={`#${SECTIONS.mission}`}
              variant="secondary"
              size="lg"
              className="rounded-full!"
              onClick={(event) => onCta(event, SECTIONS.mission)}
            >
              {HERO.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </Container>

      <Container className="relative hidden pb-8 lg:block">
        <nav
          aria-label="On this page"
          className="store-fade-up relative pt-6"
          style={delay(1.35)}
        >
          <span aria-hidden className="rule-brand absolute inset-x-0 top-0" />
          <ol className="flex flex-wrap items-center gap-x-9 gap-y-2">
            {ON_THIS_PAGE.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => goToSection(event, item.id)}
                  className="group inline-flex items-center gap-2.5 font-display text-[0.6rem] font-semibold tracking-[0.22em] text-muted uppercase transition-colors duration-300 hover:text-fg"
                >
                  <span className="tabular text-orange transition-colors duration-300 group-hover:text-orange-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}

/**
 * A quiet "drag to spin" just under the medal once it has settled (its foot
 * is measured into `--medal-foot`), gone for good the first time someone
 * spins it.
 */
function SpinHint({ shown, touch }: { shown: boolean; touch: boolean }) {
  return (
    <p
      style={{ top: "calc(var(--medal-foot, 100%) + 1.25rem)" }}
      className={cn(
        "pointer-events-none absolute inset-x-0 flex items-center justify-center gap-2 font-display text-[0.6rem] font-semibold tracking-[0.24em] text-muted uppercase transition-opacity duration-700",
        shown ? "opacity-100 delay-[2400ms]" : "opacity-0",
      )}
    >
      <MoveHorizontal className="size-3.5" strokeWidth={1.75} />
      {touch ? "Swipe to spin" : "Drag to spin"}
    </p>
  );
}

/** A pool of light falling from the upper right: blue at night, daylight by day. */
function HeroLight() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-[22%] -right-[14%] h-[78%] w-[72%] rounded-full bg-[radial-gradient(closest-side,var(--foundation-light),transparent)]" />
    </div>
  );
}
