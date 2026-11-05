"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";
import { Container, SectionLabel } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { EASE, FIELD, FIELD_ERROR, FIELD_OK, REVEAL, TYPE } from "@/features/merchandise/ui/styles";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const schema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .pipe(z.email({ error: "Enter a valid email address, like name@example.com." })),
});

type FormValues = z.infer<typeof schema>;

/** How long the demo pretends to talk to a server, so the states read as real UI. */
const DEMO_LATENCY_MS = 650;

/**
 * "Stay in the game." — the newsletter sign-up.
 *
 * There is no mailing-list service behind the store yet, so this is an
 * honest demo: the address is validated properly, the button goes through
 * its states, and the confirmation says plainly that nothing was stored or
 * sent. Swap `subscribe` for a real call (a Server Action posting to the
 * mailing-list provider) when there is one.
 */
export function NewsletterSection() {
  return (
    <section
      id={SECTION_IDS.newsletter}
      aria-labelledby="newsletter-title"
      className="relative scroll-mt-24 py-[var(--section-y)]"
    >
      <Container>
        <motion.div
          {...REVEAL}
          className="relative isolate overflow-hidden rounded-[2rem] border border-[var(--glass-border)] bg-panel p-6 shadow-[var(--shadow-card)] sm:p-10 lg:p-14"
        >
          <Glow />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <SectionLabel index="05">Newsletter</SectionLabel>
              <h2 id="newsletter-title" className={cn(TYPE.section, "mt-6")}>
                Stay in the <span className="text-brand">game</span>
                <span className="text-accent">.</span>
              </h2>
              <p className={cn(TYPE.body, "mt-5 max-w-[42ch]")}>
                Be the first to discover new drops, collections, and updates from YouInSports.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

async function subscribe() {
  // Demo only: nothing leaves the browser.
  await new Promise((resolve) => setTimeout(resolve, DEMO_LATENCY_MS));
}

function NewsletterForm() {
  const [done, setDone] = useState(false);
  const doneHeadingRef = useRef<HTMLHeadingElement>(null);
  const refocus = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  useEffect(() => {
    if (done) {
      doneHeadingRef.current?.focus();
    } else if (refocus.current) {
      refocus.current = false;
      setFocus("email");
    }
  }, [done, setFocus]);

  async function onSubmit() {
    await subscribe();
    // The address itself is never sent to analytics.
    trackEvent("merch_newsletter_submitted", { demo: true });
    setDone(true);
  }

  const error = errors.email?.message;

  return (
    <div className="relative min-h-[13.5rem] sm:min-h-[11rem]">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col items-start"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-brand-cta text-ink">
              <Check aria-hidden className="size-5" strokeWidth={2.5} />
            </span>
            <h3
              ref={doneHeadingRef}
              tabIndex={-1}
              className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-semibold tracking-[-0.03em] text-fg outline-none!"
            >
              You&apos;re on the list.
            </h3>
            <p className="mt-2 max-w-[44ch] text-[0.92rem] leading-relaxed text-muted">
              This is a demo — sign-ups aren&apos;t stored or sent yet, so nothing was saved.
            </p>
            <button
              type="button"
              onClick={() => {
                refocus.current = true;
                reset();
                setDone(false);
              }}
              className="group mt-6 inline-flex items-center gap-2 rounded-full! font-display text-[0.66rem] font-semibold tracking-[0.2em] text-muted uppercase transition-colors duration-300 hover:text-fg"
            >
              <ArrowLeft aria-hidden className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Use a different email
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            aria-labelledby="newsletter-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <label htmlFor="newsletter-email" className={TYPE.label}>
              Email address
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-email-error newsletter-note" : "newsletter-note"}
                {...register("email")}
                className={cn(FIELD, "h-14 min-w-0 flex-1 rounded-full!", error ? FIELD_ERROR : FIELD_OK)}
              />
              <Button type="submit" size="lg" disabled={isSubmitting} className="h-14 shrink-0" showArrow={!isSubmitting}>
                {isSubmitting ? "Subscribing…" : "Subscribe"}
              </Button>
            </div>
            <AnimatePresence initial={false}>
              {error && (
                <motion.p
                  id="newsletter-email-error"
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="mt-3 pl-5 text-[0.82rem] text-error"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
            <p id="newsletter-note" className="mt-4 pl-5 text-[0.76rem] leading-relaxed text-faint">
              Demo only — newsletter sign-ups open soon. Nothing you enter here is stored or sent.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Stage light in the panel's corners, dimmed by day through `--glow`. */
function Glow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-48 -right-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(var(--orange-rgb)/calc(0.16*var(--glow))),transparent_65%)]" />
      <div className="absolute -bottom-56 -left-40 size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(var(--accent-rgb)/calc(0.12*var(--glow))),transparent_65%)]" />
    </div>
  );
}
