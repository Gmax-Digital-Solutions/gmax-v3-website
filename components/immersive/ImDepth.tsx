"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { scrollLoop } from "@/lib/scroll";

/**
 * Immersive "depth": children are .im-layer elements with data-d (depth). Each moves with the cursor
 * (fine pointers only) and with scroll, in proportion to its depth. Decorative (aria-hidden) by default; pass
 * decorative={false} when a layer holds something interactive, and mark the purely decorative layers aria-hidden yourself.
 */
export function ImDepth({
  children,
  className = "",
  style,
  decorative = true,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  decorative?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-d]")).map((n) => ({ n, d: Number(n.dataset.d) || 0 }));
    let tx = 0, ty = 0, cx = 0, cy = 0, s = 0, ps = NaN;

    const loop = scrollLoop(
      el,
      () => {
        const b = el.getBoundingClientRect();
        const vh = window.innerHeight;
        s = Math.min(1, Math.max(-1, (b.top + b.height / 2 - vh / 2) / vh));
      },
      () => {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        const moving = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.0005 || s !== ps;
        ps = s;
        for (const L of layers) {
          L.n.style.transform = `translate3d(${(cx * L.d * -48).toFixed(2)}px,${(cy * L.d * -36 + s * L.d * -60).toFixed(2)}px,0)`;
        }
        return moving;
      },
    );

    const fine = hasFinePointer();
    const mv = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width - 0.5;
      ty = (e.clientY - b.top) / b.height - 0.5;
      loop.kick();
    };
    const lv = () => {
      tx = 0;
      ty = 0;
      loop.kick();
    };
    if (fine) {
      el.addEventListener("pointermove", mv, { passive: true });
      el.addEventListener("pointerleave", lv);
    }
    return () => {
      loop.stop();
      el.removeEventListener("pointermove", mv);
      el.removeEventListener("pointerleave", lv);
    };
  }, []);

  return (
    <div ref={root} className={`im-stage ${className}`} data-reveal="" aria-hidden={decorative || undefined} style={style}>
      {children}
    </div>
  );
}
