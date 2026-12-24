"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { scrollLoop } from "@/lib/scroll";

const TEXT =
  "Your website looks like every other business’s. It brings in almost no customers. And the few leads it does get go cold, because nobody answers fast enough.";

/** "The problem": words fill in as the section scrolls through the viewport. */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".mw"));
    let p = 0, painted = -1;
    const loop = scrollLoop(
      el,
      () => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.2)));
      },
      () => {
        if (p !== painted) {
          const n = words.length;
          words.forEach((w, i) => {
            const v = Math.min(1, Math.max(0, p * n * 1.15 - i));
            w.style.opacity = (0.18 + 0.82 * v).toFixed(3);
          });
          painted = p;
        }
        return false;
      },
    );
    return loop.stop;
  }, []);

  return (
    // Bottom padding is one normal section break (clamp(72px, 8vw, 120px)): "Sound familiar?" follows with no top padding.
    <section ref={root} className="flex flex-col gap-10 bg-canvas px-gutter pt-section pb-[clamp(72px,8vw,120px)] text-deep">
      <span className="mono text-indigo-600" data-reveal="">
        The problem
      </span>
      <p className="disp m-0 max-w-[1180px] text-[clamp(34px,4.6vw,68px)] leading-[1.02] tracking-[-.03em]">
        {TEXT.split(" ").map((w, i, a) => (
          <span key={i}>
            <span className="mw">{w}</span>
            {i < a.length - 1 ? " " : null}
          </span>
        ))}
      </p>
    </section>
  );
}
