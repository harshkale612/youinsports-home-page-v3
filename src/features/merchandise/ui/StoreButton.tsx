"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUTTON } from "@/features/merchandise/ui/styles";
import { cn } from "@/lib/utils";

type Variant = keyof typeof BUTTON.variant;
type Size = keyof typeof BUTTON.size;

type Shared = {
  variant?: Variant;
  size?: Size;
  /** A trailing arrow that nudges forward on hover. */
  showArrow?: boolean;
};

/** The class list for a store button, for the rare element that isn't one of the two below. */
export function storeButtonClass({ variant = "primary", size = "md", className }: Shared & { className?: string } = {}) {
  return cn(BUTTON.base, BUTTON.size[size], BUTTON.variant[variant], "group/btn", className);
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-3.5 shrink-0 transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5"
    />
  );
}

/** The store's button: flat, square-shouldered, uppercase. */
export function StoreButton({
  variant,
  size,
  showArrow = false,
  className,
  children,
  type = "button",
  ...props
}: Shared & React.ComponentProps<"button">) {
  return (
    <button type={type} className={storeButtonClass({ variant, size, className })} {...props}>
      {children}
      {showArrow && <Arrow />}
    </button>
  );
}

/** The same look as {@link StoreButton}, as a real link. */
export function StoreButtonLink({
  variant,
  size,
  showArrow = false,
  className,
  children,
  ...props
}: Shared & React.ComponentProps<typeof Link>) {
  return (
    <Link className={storeButtonClass({ variant, size, className })} {...props}>
      {children}
      {showArrow && <Arrow />}
    </Link>
  );
}
