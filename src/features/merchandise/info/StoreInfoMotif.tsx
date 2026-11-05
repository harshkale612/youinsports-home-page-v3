import { RotateCcw, Truck } from "lucide-react";
import { LogoLabel } from "@/features/merchandise/ui/LogoLabel";

/**
 * The centrepiece for the store's not-yet-published policy pages: the
 * woven logo label, with a small parcel (or return arrow) travelling round
 * a stitched orbit. Purely decorative; reduced motion stops the orbit.
 */
export function StoreInfoMotif({ kind }: { kind: "shipping" | "returns" }) {
  const Icon = kind === "shipping" ? Truck : RotateCcw;
  return (
    <div aria-hidden className="relative flex size-full items-center justify-center">
      <div className="absolute inset-[7%] rounded-full border border-dashed border-tint/15" />
      <div className="absolute inset-[19%] rounded-full border border-tint/[0.06]" />
      <div className="absolute inset-[7%] animate-orbit [animation-duration:14s]">
        <span className="absolute top-0 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-tint/10 bg-popover text-orange-strong shadow-[var(--shadow-popover)] backdrop-blur-md">
          {/* Turns against the orbit so the icon stays upright. */}
          <span className="flex animate-orbit [animation-direction:reverse] [animation-duration:14s]">
            <Icon className="size-4" strokeWidth={1.8} />
          </span>
        </span>
      </div>
      <LogoLabel size="lg" decorative className="relative" />
    </div>
  );
}
