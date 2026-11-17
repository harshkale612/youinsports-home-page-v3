"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { SECTION_IDS } from "@/features/merchandise/lib/routes";
import { StoreButton } from "@/features/merchandise/ui/StoreButton";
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
 * mailing-list provider) when there is one; a failure there shows the error
 * state below instead of the confirmation.
 */
export function NewsletterSection() {
  return (
    <section
      id={SECTION_IDS.newsletter}
      aria-labelledby="newsletter-title"
      className="scroll-mt-16 py-[clamp(5rem,10vw,8.5rem)]"
    >
      <Container className="flex max-w-[44rem] flex-col items-center text-center">
        <motion.h2 id="newsletter-title" {...REVEAL} className={TYPE.section}>
          Stay in the game.
        </motion.h2>
        <motion.p
          {...REVEAL}
          transition={{ ...REVEAL.transition, delay: 0.08 }}
          className={cn(TYPE.body, "mt-5 max-w-[46ch]")}
        >
          Discover new arrivals, collection updates and everything happening at YouInSports.
        </motion.p>
        <motion.div {...REVEAL} transition={{ ...REVEAL.transition, delay: 0.14 }} className="mt-9 w-full">
          <NewsletterForm />
        </motion.div>
      </Container>
    </section>
  );
}

async function subscribe(email: string) {
  // Demo only: nothing leaves the browser. A real provider call goes here and
  // should throw on failure.
  void email;
  await new Promise((resolve) => setTimeout(resolve, DEMO_LATENCY_MS));
}

function NewsletterForm() {
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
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

  async function onSubmit({ email }: FormValues) {
    setFailed(false);
    try {
      await subscribe(email);
    } catch {
      setFailed(true);
      return;
    }
    // The address itself is never sent to analytics.
    trackEvent("merch_newsletter_submitted", { demo: true });
    setDone(true);
  }

  const error = errors.email?.message;

  return (
    <div className="relative min-h-[9.5rem] text-left">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex flex-col items-center text-center"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-fg text-void">
              <Check aria-hidden className="size-5" strokeWidth={2.2} />
            </span>
            <h3
              ref={doneHeadingRef}
              tabIndex={-1}
              className="mt-5 font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-fg outline-none!"
            >
              Thank you.
            </h3>
            <p className="mt-2 max-w-[44ch] text-[0.92rem] leading-relaxed text-muted">
              Newsletter sign-ups open soon. This preview doesn&apos;t store or send your address, so
              nothing was saved.
            </p>
            <button
              type="button"
              onClick={() => {
                refocus.current = true;
                reset();
                setDone(false);
              }}
              className="group mt-5 inline-flex items-center gap-2 rounded-[2px]! font-display text-[0.68rem] font-semibold tracking-[0.16em] text-muted uppercase transition-colors duration-300 hover:text-fg"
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Email address"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-email-error newsletter-note" : "newsletter-note"}
                {...register("email")}
                className={cn(FIELD, "h-[3.25rem] min-w-0 sm:flex-1", error ? FIELD_ERROR : FIELD_OK)}
              />
              <StoreButton type="submit" variant="solid" size="lg" disabled={isSubmitting} className="sm:w-44">
                {isSubmitting ? "Subscribing…" : "Subscribe"}
              </StoreButton>
            </div>
            <AnimatePresence initial={false}>
              {(error || failed) && (
                <motion.p
                  id="newsletter-email-error"
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="mt-3 text-[0.84rem] text-error"
                >
                  {error ?? "We couldn't sign you up just now. Please try again in a moment."}
                </motion.p>
              )}
            </AnimatePresence>
            <p id="newsletter-note" className="mt-3 text-center text-[0.78rem] leading-relaxed text-faint sm:text-left">
              Preview only: newsletter sign-ups open soon, and nothing you enter here is stored or sent.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
