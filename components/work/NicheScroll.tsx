"use client";

import { useEffect } from "react";
import { FILTERS, rowId } from "@/lib/work";

const SLUGS = new Set(FILTERS.map((f) => f.slug).filter(Boolean));

/** /work?niche=<slug> deep links (About, ads, old links) open at that niche's row. Unknown values are ignored. */
export function NicheScroll() {
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("niche");
    if (!slug || !SLUGS.has(slug as never)) return;
    const el = document.getElementById(rowId(slug));
    if (!el) return;
    const raf = requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(raf);
  }, []);
  return null;
}
