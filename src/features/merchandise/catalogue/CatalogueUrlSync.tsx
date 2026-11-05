"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type { CatalogueQuery } from "@/types/merchandise";
import { parseCatalogueParams, writeCatalogueParams } from "@/features/merchandise/lib/catalog";

/**
 * Keeps the catalogue and the address bar in step, both ways.
 *
 * URL → state: on arrival and whenever the URL changes underneath the page —
 * a footer link like `/merchandise?category=hoodies#shop`, Back/Forward.
 * State → URL: every filter, search or sort change is written back with
 * `history.replaceState`, so a filtered view can be shared or reloaded, with
 * no navigation and no new history entries.
 *
 * It is the only part of the catalogue that reads the URL, and it renders
 * nothing — so the Suspense boundary that `useSearchParams` needs stays tiny
 * and the product grid itself still prerenders.
 */
export function CatalogueUrlSync({
  state,
  onUrlChange,
}: {
  state: CatalogueQuery;
  /** Called with the URL's catalogue state; the owner ignores it when it matches. */
  onUrlChange: (next: CatalogueQuery) => void;
}) {
  const params = useSearchParams();
  const search = params.toString();
  // The query string we last wrote ourselves, so its echo isn't read back.
  const written = useRef<string | null>(null);
  const firstWrite = useRef(true);

  useEffect(() => {
    if (search === written.current) return;
    onUrlChange(parseCatalogueParams(new URLSearchParams(search)));
  }, [search, onUrlChange]);

  useEffect(() => {
    // On arrival the URL is the source of truth: reading it (above) must not
    // be undone by writing the default state over it first.
    if (firstWrite.current) {
      firstWrite.current = false;
      return;
    }
    const current = new URLSearchParams(window.location.search);
    const next = writeCatalogueParams(current, state);
    const nextSearch = next.toString();
    if (nextSearch === current.toString()) return;

    written.current = nextSearch;
    const url = new URL(window.location.href);
    url.search = nextSearch;
    window.history.replaceState(null, "", url);
  }, [state]);

  return null;
}
