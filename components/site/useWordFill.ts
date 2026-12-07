"use client";

import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { scrollLoop } from "@/lib/scroll";

/**
 * Words (`.mw` inside `ref`) light up one by one as the block scrolls through the viewport.
 * Progress p = (0.85·vh − top) / (height + tail·vh); word i gets opacity min + (1 − min)·clamp(p·n·k − i).
 * With reduced motion nothing runs and the CSS keeps the words at full strength.
 */
export function useWordFill(ref: RefObject<HTMLElement | null>, { tail, k, min }: { tail: number; k: number; min: number }) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".mw"));
    let p = 0, painted = -1;
    const loop = scrollLoop(
      el,
      () => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * tail)));
      },
      () => {
        if (p !== painted) {
          const n = words.length;
          words.forEach((w, i) => {
            const v = Math.min(1, Math.max(0, p * n * k - i));
            w.style.opacity = (min + (1 - min) * v).toFixed(3);
          });
          painted = p;
        }
        return false;
      },
    );
    return loop.stop;
  }, [ref, tail, k, min]);
}
