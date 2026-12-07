"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";

type Props = {
  /** Accessible name for the section. */
  label: string;
  /** Content of the extra-wide strip (image or placeholder). */
  strip: ReactNode;
  /** Text laid over the bottom of the strip. */
  children: ReactNode;
};

/** Immersive "pan": an extra-wide strip pans sideways (0 → -50%) as the section scrolls past. */
export function ImPan({ label, strip, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const paint = (p: number) => {
      if (track.current) track.current.style.transform = `translate3d(${(-p * 50).toFixed(3)}%,0,0)`;
    };
    if (prefersReducedMotion()) {
      paint(1);
      return;
    }
    let t = 0, c = 0;
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        const r = el.getBoundingClientRect();
        t = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      },
      () => {
        let moving;
        [c, moving] = approach(c, t, 0.09);
        paint(c);
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <section ref={root} className="im-pan" aria-label={label}>
      <div ref={track} className="im-pan-track">
        {strip}
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg,rgba(9,10,19,.2) 0%,rgba(9,10,19,0) 40%,rgba(9,10,19,.75) 100%)" }}
      />
      <div className="im-pan-txt">{children}</div>
    </section>
  );
}
