"use client";

import { motion } from "motion/react";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EASE } from "@/features/merchandise/ui/styles";

/**
 * Nothing matched. Says what was searched for, and offers the two ways out:
 * drop the search, or start again from everything.
 */
export function EmptyResults({
  query,
  categoryLabel,
  onClearSearch,
  onReset,
}: {
  query: string;
  /** The active category's name, when one is chosen. */
  categoryLabel: string | null;
  onClearSearch: () => void;
  onReset: () => void;
}) {
  const term = query.trim();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="flex flex-col items-center rounded-3xl border border-dashed border-tint/[0.12] px-6 py-16 text-center md:py-20"
    >
      <span className="flex size-16 items-center justify-center rounded-full border border-tint/10 bg-tile text-faint shadow-[var(--shadow-tile)]">
        <SearchX aria-hidden className="size-6" strokeWidth={1.6} />
      </span>
      <h3 className="mt-6 max-w-md font-display text-[clamp(1.25rem,2.2vw,1.6rem)] leading-tight font-semibold tracking-[-0.02em] text-balance text-fg">
        {term ? (
          <>
            No products {categoryLabel ? `in ${categoryLabel} ` : ""}match &ldquo;{term}&rdquo;
          </>
        ) : (
          <>Nothing here yet</>
        )}
      </h3>
      <p className="mt-3 max-w-sm text-pretty text-[0.92rem] leading-relaxed text-muted">
        Check the spelling, try a broader word like &ldquo;tee&rdquo; or &ldquo;bag&rdquo;, or browse the whole
        collection.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {term && (
          <Button variant="secondary" onClick={onClearSearch}>
            Clear search
          </Button>
        )}
        <Button onClick={onReset} showArrow>
          View all products
        </Button>
      </div>
    </motion.div>
  );
}
