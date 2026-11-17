import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

export type PlaceholderSize = "xs" | "sm" | "md" | "lg";

/**
 * What a photograph slot shows until its photograph arrives: the studio grey
 * every product is shot on, with the shot's name set small in the middle, so
 * a missing photo reads as "photography to come" rather than as something
 * broken, and the grid around it keeps its rhythm.
 *
 * It is decorative (`aria-hidden`): there is no picture to describe yet, and
 * the product's name is always in the text beside it. The grey is the same
 * in both themes (like the photographs), so its ink is fixed too.
 */
export function PhotoPlaceholder({
  label,
  size = "md",
  note = "Photography coming soon",
  hideContent = false,
  className,
}: {
  /** The shot's name: "Front", "Campaign photograph"… */
  label?: string;
  size?: PlaceholderSize;
  /** Kept for API compatibility with callers that pass a ratio note; not shown. */
  ratio?: string;
  note?: string;
  /** Keeps the backdrop but drops the caption, e.g. behind a photo with transparency. */
  hideContent?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden bg-[var(--store-photo)]", className)}>
      {!hideContent && size !== "xs" && (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center text-[#5a5f66]">
          <Camera strokeWidth={1.25} className={cn("opacity-70", size === "lg" ? "size-6" : "size-4")} />
          <span className="flex flex-col items-center gap-1.5">
            {label && (
              <span
                className={cn(
                  "font-display font-semibold tracking-[0.2em] uppercase",
                  size === "lg" ? "text-[0.68rem]" : "text-[0.58rem]",
                )}
              >
                {label}
              </span>
            )}
            {size !== "sm" && (
              <span className={cn("opacity-80", size === "lg" ? "text-[0.8rem]" : "text-[0.7rem]")}>{note}</span>
            )}
          </span>
        </div>
      )}
    </div>
  );
}
