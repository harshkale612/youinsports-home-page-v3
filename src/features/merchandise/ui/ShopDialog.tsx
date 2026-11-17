"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { BAR_ICON, EASE } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

/**
 * The store's dialogs (the bag drawer, quick view, the size guide), built on
 * the native `<dialog>` element opened with `showModal()`: the rest of the
 * page goes inert, Tab stays inside, Escape closes it, and focus returns to
 * whatever opened it when it closes.
 *
 * `drawer` slides in from the right edge; `modal` rises as a bottom sheet on
 * phones and settles in the centre from `sm` up; `top` drops down from the
 * top edge across the full width (the store's search). Mounted only while
 * open, so each opening starts fresh.
 */

type DialogVariant = "drawer" | "modal" | "top";

type ShopDialogProps = {
  open: boolean;
  onDismiss: () => void;
  /** Id of the element that names the dialog (its heading). */
  labelledBy: string;
  describedBy?: string;
  variant?: DialogVariant;
  /** Classes for the panel, e.g. a max width. */
  className?: string;
  children: React.ReactNode;
};

export function ShopDialog({ open, ...props }: ShopDialogProps) {
  return <AnimatePresence>{open && <DialogFrame key="dialog" {...props} />}</AnimatePresence>;
}

function DialogFrame({ onDismiss, labelledBy, describedBy, variant = "modal", className, children }: Omit<ShopDialogProps, "open">) {
  const ref = useRef<HTMLDialogElement>(null);
  const dismissRef = useRef(onDismiss);
  const [wide] = useState(() => window.matchMedia("(min-width: 640px)").matches);

  useEffect(() => {
    dismissRef.current = onDismiss;
  }, [onDismiss]);

  // A layout effect, not a passive one: its cleanup runs before React takes
  // the dialog out of the document, and only an attached dialog's `close()`
  // hands focus back to the control that opened it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    const unlock = lockScroll();

    // Chrome closes a modal itself on a second quick Escape, skipping our
    // exit animation; keep the open state in step when that happens. The
    // event is queued, so one left over from an earlier close (StrictMode's
    // remount in development) can land after the dialog has reopened — a
    // close event while the dialog is open is stale and ignored.
    function onNativeClose() {
      if (dialog?.open) return;
      dismissRef.current();
    }
    dialog.addEventListener("close", onNativeClose);

    return () => {
      dialog.removeEventListener("close", onNativeClose);
      unlock();
      if (dialog.open) dialog.close();
      // If focus still ended up nowhere (the opener re-rendered away, say),
      // put it back on the opener ourselves when it's still on the page.
      if (opener?.isConnected && (document.activeElement === document.body || dialog.contains(document.activeElement))) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  const panel =
    variant === "drawer"
      ? {
          initial: { x: "100%" },
          animate: { x: 0, transition: { duration: 0.5, ease: EASE } },
          exit: { x: "100%", transition: { duration: 0.32, ease: [0.4, 0, 1, 1] as const } },
        }
      : variant === "top"
        ? {
            initial: { y: "-100%" },
            animate: { y: 0, transition: { duration: 0.5, ease: EASE } },
            exit: { y: "-100%", transition: { duration: 0.3, ease: [0.4, 0, 1, 1] as const } },
          }
        : wide
        ? {
            initial: { opacity: 0, y: 18, scale: 0.97 },
            animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE } },
            exit: { opacity: 0, y: 10, scale: 0.98, transition: { duration: 0.2 } },
          }
        : {
            initial: { y: "100%" },
            animate: { y: 0, transition: { duration: 0.5, ease: EASE } },
            exit: { y: "100%", transition: { duration: 0.3, ease: [0.4, 0, 1, 1] as const } },
          };

  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onCancel={(event) => {
        // Escape: run the exit animation instead of vanishing.
        event.preventDefault();
        onDismiss();
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-fg backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden
        onClick={onDismiss}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.35 } }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
        className="absolute inset-0 bg-scrim backdrop-blur-[6px]"
      />
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex",
          variant === "drawer"
            ? "justify-end"
            : variant === "top"
              ? "items-start justify-center"
              : "items-end justify-center sm:items-center sm:p-6",
        )}
      >
        <motion.div
          {...panel}
          className={cn(
            "pointer-events-auto relative flex flex-col overflow-hidden border-[var(--glass-border)] bg-dialog shadow-[var(--shadow-dialog)]",
            variant === "drawer"
              ? "h-full w-full max-w-[28rem] border-l"
              : variant === "top"
                ? "max-h-[88dvh] w-full border-b"
                : "max-h-[92dvh] w-full rounded-t-[12px] border-t sm:max-h-[min(88dvh,52rem)] sm:max-w-3xl sm:rounded-[8px] sm:border",
            className,
          )}
        >
          {children}
        </motion.div>
      </div>
    </dialog>,
    document.body,
  );
}

/** The dialog's close control, labelled for screen readers. */
export function DialogCloseButton({ onClick, label = "Close", className }: { onClick: () => void; label?: string; className?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className={cn(BAR_ICON, className)}>
      <X className="size-4" aria-hidden />
    </button>
  );
}

let scrollLocks = 0;

/**
 * Stops the page scrolling behind a dialog. The scrollbar's width is kept as
 * padding (and published as `--scroll-lock-gap` for fixed bars), so nothing
 * jumps sideways when it disappears. Nested locks are counted.
 */
export function lockScroll() {
  const root = document.documentElement;
  if (scrollLocks++ === 0) {
    const gap = window.innerWidth - root.clientWidth;
    root.style.setProperty("--scroll-lock-gap", `${gap}px`);
    root.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--scrollLocks === 0) {
      root.style.overflow = "";
      root.style.removeProperty("--scroll-lock-gap");
      document.body.style.paddingRight = "";
    }
  };
}
