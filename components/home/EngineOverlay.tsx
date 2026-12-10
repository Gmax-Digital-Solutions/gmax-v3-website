"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** The engine section's overlay image (decorative). Swap the file here. */
export const ENGINE_OVERLAY = { src: "/images/engine-overlay.jpg", width: 2400, height: 1400 } as const;

/*
 * Translucent image above the G node and below the Intro and chips (screen blend, so it only adds light:
 * the lines, dots and G stay visible through it). Masked to a radial pool around the G, cut off above the
 * Intro's bottom edge and faded at the section's bottom. Centre and cut-off are re-measured on resize.
 * Ported from docs/reference/engine-overlay-preview.html.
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
      const intro = sec.querySelector<HTMLElement>("[data-eng-intro]")?.getBoundingClientRect();
      if (node) {
        el.style.setProperty("--eng-x", `${(node.left - sr.left + node.width / 2).toFixed(0)}px`);
        el.style.setProperty("--eng-y", `${(node.top - sr.top + node.height / 2).toFixed(0)}px`);
      }
      el.style.setProperty("--eng-r", `${(sr.width * 0.35).toFixed(0)}px`);
      if (intro) el.style.setProperty("--eng-top", `${(intro.bottom - sr.top).toFixed(0)}px`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(sec);
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="eng-overlay" aria-hidden="true">
      <Image src={ENGINE_OVERLAY.src} alt="" fill sizes="100vw" loading="lazy" />
    </div>
  );
}
