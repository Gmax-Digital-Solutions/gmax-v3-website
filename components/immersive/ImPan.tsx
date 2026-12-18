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
  /**
   * Size the track to its content and pan exactly to its end (for a row of frames longer than two screens).
   * Default: a 200%-wide track that pans by half its width.
   */
  fit?: boolean;
};

/** Immersive "pan": an extra-wide strip pans sideways (0 → -50%, or to its end with `fit`) as the section scrolls past. */
export function ImPan({ label, strip, children, fit = false }: Props) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let dist = 0; // fit: how far the track has to travel, in px
    let last = 0;
    const paint = (p: number) => {
      last = p;
      if (!track.current) return;
      track.current.style.transform = fit ? `translate3d(${(-p * dist).toFixed(1)}px,0,0)` : `translate3d(${(-p * 50).toFixed(3)}%,0,0)`;
    };
    let ro: ResizeObserver | undefined;
    if (fit && track.current) {
      const measure = () => {
        dist = Math.max(0, (track.current?.scrollWidth ?? 0) - el.clientWidth);
        paint(last);
      };
      ro = new ResizeObserver(measure);
      ro.observe(el);
      ro.observe(track.current);
      measure();
    }
    if (prefersReducedMotion()) {
      paint(1);
      return () => ro?.disconnect();
    }
    let t = 0,
      c = 0;
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        const r = el.getBoundingClientRect();
        // fit: pan while at least half the section is on screen, so the last frame is reached while it is still visible
        const raw = fit ? (vh - r.height / 2 - r.top) / vh : (vh - r.top) / (vh + r.height);
        t = Math.min(1, Math.max(0, raw));
      },
      () => {
        let moving;
        [c, moving] = approach(c, t, 0.09);
        paint(c);
        return moving;
      },
    );
    return () => {
      loop.stop();
      ro?.disconnect();
    };
  }, [fit]);

  return (
    <section ref={root} className="im-pan" aria-label={label}>
      <div ref={track} className={fit ? "im-pan-track im-pan-fit" : "im-pan-track"}>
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
