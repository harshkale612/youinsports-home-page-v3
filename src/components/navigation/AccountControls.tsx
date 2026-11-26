"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, UserRound } from "lucide-react";
import { ACCOUNT_LINKS } from "@/components/navigation/links";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

type Placement = "bar" | "popover" | "menu";

/** The bar's call-to-action voice, the same as the homepage's "Join". */
const LABEL = "font-display text-[0.62rem] font-bold tracking-[0.16em] whitespace-nowrap uppercase";

/** Where the account button stands in for the pair: from `lg` up to `xl`. */
const POPOVER_RANGE = "(64rem <= width < 80rem)";

/** The arrows' glide, on the site's ease. */
const GLIDE = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * Log in and Sign up in the site bar.
 *
 * From `xl` both sit at the end of the bar, set apart from its icon buttons by
 * a hairline. Between `lg` and `xl` the six section links leave room for one
 * more icon, not two labels, so the pair folds into an account button with a
 * small panel. Below `lg` the links fold into the menu and the pair goes with
 * them (`AccountMenuLinks`); from `md` there is still room for Sign up itself.
 */
export function AccountBarControls({ signUp = true }: { signUp?: boolean }) {
  return (
    <>
      <span aria-hidden className="hidden h-5 w-px bg-tint/10 xl:block" />
      <LogInLink placement="bar" className="hidden h-9 px-4 xl:inline-flex" />
      <AccountPopover className="hidden lg:block xl:hidden" />
      {signUp && (
        <SignUpLink placement="bar" className="hidden h-9 gap-2.5 pr-1 pl-4 md:inline-flex lg:hidden xl:inline-flex" />
      )}
    </>
  );
}

/** The pair at the foot of the folded menu, side by side and thumb-sized. */
export function AccountMenuLinks({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease, delay: 0.1 }}
      className="grid grid-cols-2 gap-3 pt-5 pb-2"
    >
      <LogInLink placement="menu" onNavigate={onNavigate} className="h-12 justify-center text-[0.68rem]" />
      <SignUpLink
        placement="menu"
        onNavigate={onNavigate}
        className="h-12 gap-2 pr-1.5 pl-4 text-[0.68rem]"
        chipClassName="size-9"
      />
    </motion.div>
  );
}

/**
 * The quiet half of the pair: an outlined pill that lights up blue, like the
 * bar's icon buttons.
 */
function LogInLink({
  placement,
  onNavigate,
  className,
}: {
  placement: Placement;
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname();
  const current = pathname === ACCOUNT_LINKS.logIn;

  return (
    <Link
      href={ACCOUNT_LINKS.logIn}
      aria-current={current ? "page" : undefined}
      onClick={() => {
        trackEvent("account_cta_clicked", { action: "log_in", placement, from: pathname });
        onNavigate?.();
      }}
      className={cn(
        // `rounded-full!` keeps the pill round under the global focus ring.
        "inline-flex shrink-0 items-center rounded-full! border text-fg",
        "transition-[border-color,background-color] duration-300 hover:border-accent/60 hover:bg-accent-soft",
        current ? "border-accent/60" : "border-tint/15",
        LABEL,
        className,
      )}
    >
      Log in
    </Link>
  );
}

/**
 * The bright half: the site's lit-orange call to action, carrying an ink chip
 * with an arrow in it. On hover a glint crosses the pill and the arrow runs
 * out of the chip while the next one runs in.
 */
function SignUpLink({
  placement,
  onNavigate,
  className,
  chipClassName,
}: {
  placement: Placement;
  onNavigate?: () => void;
  className?: string;
  chipClassName?: string;
}) {
  const pathname = usePathname();

  return (
    <Link
      href={ACCOUNT_LINKS.signUp}
      aria-current={pathname === ACCOUNT_LINKS.signUp ? "page" : undefined}
      onClick={() => {
        trackEvent("account_cta_clicked", { action: "sign_up", placement, from: pathname });
        onNavigate?.();
      }}
      className={cn(
        "group/signup bg-brand-cta relative isolate inline-flex shrink-0 items-center overflow-hidden rounded-full! text-ink",
        "transition-[translate,scale,box-shadow] duration-300 ease-out active:scale-[0.97] motion-safe:hover:-translate-y-px",
        LABEL,
        className,
      )}
    >
      {/* The glint, swept once per hover; it jumps back unseen, so leaving the
          pill doesn't sweep it again. White in both themes, because the pill
          is the same orange in both, and overlaid so it lifts the orange
          rather than greying it. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 -translate-x-full mix-blend-overlay",
          "bg-[linear-gradient(105deg,transparent_28%,rgb(255_255_255/0.85)_50%,transparent_72%)]",
          "motion-safe:group-hover/signup:translate-x-full motion-safe:group-hover/signup:transition-transform motion-safe:group-hover/signup:duration-700",
          "motion-safe:group-focus-visible/signup:translate-x-full motion-safe:group-focus-visible/signup:transition-transform motion-safe:group-focus-visible/signup:duration-700",
        )}
      />
      <span className="flex-1 text-center">Sign up</span>
      <span
        aria-hidden
        className={cn(
          "relative grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-ink text-[var(--brand-orange)]",
          chipClassName,
        )}
      >
        <ArrowRight
          className={cn(
            "size-3.5",
            GLIDE,
            "motion-safe:group-hover/signup:translate-x-[170%] motion-safe:group-focus-visible/signup:translate-x-[170%]",
          )}
        />
        <ArrowRight
          className={cn(
            "absolute inset-0 m-auto size-3.5 translate-x-[-170%]",
            GLIDE,
            "motion-safe:group-hover/signup:translate-x-0 motion-safe:group-focus-visible/signup:translate-x-0",
          )}
        />
      </span>
    </Link>
  );
}

/**
 * The account button between `lg` and `xl`: a round icon like its neighbours,
 * opening a small panel with the pair in it.
 */
function AccountPopover({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const inRange = useMediaQuery(POPOVER_RANGE);
  const shown = open && inRange;

  useEffect(() => {
    if (!open) return;
    // The button only exists in this range. If the window leaves it, the panel
    // closes rather than waiting, hidden, to reappear on the way back.
    const range = window.matchMedia(POPOVER_RANGE);
    function onRangeChange() {
      if (!range.matches) setOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    }
    range.addEventListener("change", onRangeChange);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      range.removeEventListener("change", onRangeChange);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={cn("relative", className)}
      onBlur={(event) => {
        // Tabbing past the panel closes it. Clicks elsewhere are handled above:
        // a click on the panel's own padding blurs with no `relatedTarget`.
        const next = event.relatedTarget;
        if (next instanceof Node && !rootRef.current?.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Account: log in or sign up"
        aria-expanded={shown}
        aria-controls={shown ? panelId : undefined}
        className={cn(
          "flex size-9 items-center justify-center rounded-full! border transition-colors duration-300 hover:border-accent/60 hover:text-fg",
          shown ? "border-accent/60 text-fg" : "border-tint/10 text-muted",
        )}
      >
        <UserRound className="size-4" aria-hidden />
      </button>

      <AnimatePresence>
        {shown && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.16 } }}
            transition={{ duration: 0.32, ease }}
            style={{ transformOrigin: "top right" }}
            className="absolute top-full right-0 mt-3 flex w-60 flex-col gap-2 rounded-[1.4rem] border border-tint/10 bg-popover p-2 shadow-[var(--shadow-popover)] backdrop-blur-xl"
          >
            <p className="px-3 pt-2 pb-1 font-display text-[0.58rem] font-semibold tracking-[0.22em] text-faint uppercase">
              Your account
            </p>
            <SignUpLink
              placement="popover"
              onNavigate={() => setOpen(false)}
              className="h-11 w-full gap-2 pr-1.5 pl-4"
              chipClassName="size-8"
            />
            <LogInLink placement="popover" onNavigate={() => setOpen(false)} className="h-11 w-full justify-center" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
