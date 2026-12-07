"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";

type Props = {
  /** Accessible name for the section. */
  label: string;
  /** Background of the image layer (until the real image arrives). */
  background: string;
  /** Image/video or a placeholder. */
  media: ReactNode;
  /** Text laid over the bottom of the image. */
  children: ReactNode;
};

/** Immersive "iris": a circle mask widens from 12% to full screen as you scroll. */
export function ImIris({ label, background, media, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let t = 0, c = 0;
    const paint = (p: number) => {
      if (win.current) win.current.style.clipPath = `circle(${(12 + 66 * p).toFixed(2)}% at 50% 50%)`;
      if (img.current) img.current.style.transform = `scale(${(1.2 - 0.2 * p).toFixed(4)})`;
    };
    if (prefersReducedMotion()) {
      paint(1);
      return;
    }
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        t = Math.min(1, Math.max(0, (vh - el.getBoundingClientRect().top) / vh));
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
    <section ref={root} className="im-iris" aria-label={label}>
      <div ref={win} className="im-iris-win">
        <div ref={img} className="im-img" style={{ inset: "-6%", background }}>
          {media}
        </div>
        <div className="im-shade" />
      </div>
      <div className="im-iris-txt">{children}</div>
    </section>
  );
}
