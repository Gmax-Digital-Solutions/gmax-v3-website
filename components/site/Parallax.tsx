"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { scrollLoop } from "@/lib/scroll";

/**
 * Gentle scroll parallax: moves its content by (distance from the viewport centre × speed).
 * A negative speed makes it drift against the scroll. Off under reduced motion.
 */
export function Parallax({ speed, children, className }: { speed: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !speed || prefersReducedMotion()) return;
    let y = 0, painted = NaN;
    const loop = scrollLoop(
      el,
      () => {
        // Measure without our own offset so the movement doesn't feed back into itself.
        const r = el.getBoundingClientRect();
        const top = r.top - (Number.isNaN(painted) ? 0 : painted);
        y = (top + r.height / 2 - window.innerHeight / 2) * speed;
      },
      () => {
        if (y !== painted) {
          el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
          painted = y;
        }
        return false;
      },
    );
    return loop.stop;
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
