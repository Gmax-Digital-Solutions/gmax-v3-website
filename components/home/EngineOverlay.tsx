"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** The engine section's overlay image (decorative). Swap the file here. */
export const ENGINE_OVERLAY = { src: "/images/engine-overlay.jpg", width: 2400, height: 1400 } as const;

/*
 * The engine image as a large panel (80% of the section) stacked above the G node and below the Intro and chips,
 * at .74 opacity so the G and lines still show through at lower contrast. Its top is set so the panel is centred
 * on the G, clamped inside the section, and re-measured on resize.
 */
export function EngineOverlay() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const sec = el?.parentElement;
    if (!el || !sec) return;
    const measure = () => {
      const sr = sec.getBoundingClientRect();
      const node = sec.querySelector<HTMLElement>(".eng-node")?.getBoundingClientRect();
      if (!node) return;
      const cy = node.top - sr.top + node.height / 2;
      const h = el.offsetHeight;
      el.style.top = `${Math.max(0, Math.min(sr.height - h, cy - h / 2)).toFixed(0)}px`;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(sec);
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="eng-overlay" aria-hidden="true">
      <Image src={ENGINE_OVERLAY.src} alt="" fill sizes="80vw" loading="lazy" />
    </div>
  );
}
