"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Home hero media: scales 0.9 → 1 as it scrolls in, tilts toward the cursor (±4deg).
 * rAF runs only while the media is on screen.
 */
export function HeroMedia({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const fine = hasFinePointer();
    let tx = 0, ty = 0, rx = 0, ry = 0, hs = 1, raf = 0, visible = false;

    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      hs = 0.9 + 0.1 * Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.8)));
    };
    const loop = () => {
      rx += (tx - rx) * 0.08;
      ry += (ty - ry) * 0.08;
      el.style.transform = `perspective(1400px) scale(${hs.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      ty = inside ? ((e.clientX - r.left) / r.width - 0.5) * 8 : 0;
      tx = inside ? -((e.clientY - r.top) / r.height - 0.5) * 8 : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    if (fine) window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={ref} data-cursor="view" className={`ph hero-media will-change-transform ${className}`} style={style}>
      {children}
    </div>
  );
}
