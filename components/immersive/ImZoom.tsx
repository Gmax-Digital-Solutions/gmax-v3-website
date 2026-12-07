"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";

type Props = {
  /** Accessible name for the section. */
  label: string;
  /** The two words that part to reveal the image. */
  words: [string, string];
  caption: string;
  /** Background of the image layer (until the real image arrives). */
  background: string;
  /** Image/video or a placeholder. */
  children: ReactNode;
};

/** Immersive "zoom": a window opens to full-bleed as you scroll, the words part. */
export function ImZoom({ label, words, caption, background, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const l = useRef<HTMLSpanElement>(null);
  const r = useRef<HTMLSpanElement>(null);
  const cap = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let t = 0, c = 0;
    const paint = (p: number) => {
      const k = 1 - p;
      if (win.current) win.current.style.clipPath = `inset(${(k * 18).toFixed(2)}% ${(k * 22).toFixed(2)}% round ${(k * 40).toFixed(1)}px)`;
      if (img.current) img.current.style.transform = `scale(${(1.25 - 0.25 * p).toFixed(4)})`;
      if (l.current) l.current.style.transform = `translateX(${(-p * 42).toFixed(2)}vw)`;
      if (r.current) r.current.style.transform = `translateX(${(p * 42).toFixed(2)}vw)`;
      if (cap.current) {
        cap.current.style.opacity = p > 0.82 ? "1" : "0";
        cap.current.style.transform = p > 0.82 ? "none" : "translateY(16px)";
      }
    };
    if (prefersReducedMotion()) {
      paint(1);
      return;
    }
    const loop = scrollLoop(
      el,
      () => {
        const b = el.getBoundingClientRect();
        const vh = window.innerHeight;
        t = Math.min(1, Math.max(0, (vh - b.top) / (vh * 0.95)));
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
    <section ref={root} className="im-zoom" aria-label={label}>
      <div ref={win} className="im-win">
        <div ref={img} className="im-img" style={{ background }}>
          {children}
        </div>
        <div className="im-shade" />
      </div>
      <div className="im-words" aria-hidden="true">
        <span ref={l} className="disp">
          {words[0]}
        </span>
        <span ref={r} className="disp">
          {words[1]}
        </span>
      </div>
      <p ref={cap} className="im-cap mono" style={{ margin: 0, opacity: 0 }}>
        {caption}
      </p>
    </section>
  );
}
