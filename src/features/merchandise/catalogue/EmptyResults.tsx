"use client";

import { motion } from "motion/react";
import { StoreButton } from "@/features/merchandise/ui/StoreButton";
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
  /** The active department's name, when one is chosen. */
  categoryLabel: string | null;
  onClearSearch: () => void;
  onReset: () => void;
}) {
  const term = query.trim();
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="flex flex-col items-center border-y border-tint/10 px-6 py-16 text-center md:py-24"
    >
      <h3 className="max-w-md font-display text-[clamp(1.25rem,2.2vw,1.6rem)] leading-tight font-semibold tracking-[-0.02em] text-balance text-fg">
        {term ? (
          <>
            No products {categoryLabel ? `in ${categoryLabel} ` : ""}match &ldquo;{term}&rdquo;
          </>
        ) : (
          <>No products match these filters</>
        )}
      </h3>
      <p className="mt-3 max-w-sm text-pretty text-[0.95rem] leading-relaxed text-muted">
        Check the spelling, try a broader word like &ldquo;tee&rdquo; or &ldquo;bag&rdquo;, or browse the whole
        collection.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {term && (
          <StoreButton variant="outline" onClick={onClearSearch}>
            Clear search
          </StoreButton>
        )}
        <StoreButton variant="solid" onClick={onReset} showArrow>
          View all products
        </StoreButton>
      </div>
    </motion.div>
  );
}
