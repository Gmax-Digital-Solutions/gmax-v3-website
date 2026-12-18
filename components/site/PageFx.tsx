"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { Logo } from "@/components/site/Logo";

/**
 * Per-page motion root (mounted by app/template.tsx, so it replays on every navigation):
 * page-open curtain, load choreography (.is-loaded), [data-reveal] scroll reveals, [data-magnetic] pull.
 */
export function PageFx({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Load choreography: two frames so the initial state paints first.
  useEffect(() => {
    let a = 0, b = 0;
    a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setLoaded(true));
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, []);

  // Scroll reveals: fade + rise once, stagger via --d.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = el.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((i) => i.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      // threshold 0: any part of the element counts, so elements taller than the screen (the one-column Work grid) still reveal.
      { threshold: 0, rootMargin: "0px 0px -60px 0px" },
    );
    items.forEach((i) => io.observe(i));
    // Elements rendered later (e.g. a Suspense boundary swapping its fallback) are picked up too. One already on screen
    // is shown at once (before it paints), so replacing visible content never flashes; the rest reveal on scroll.
    const mo = new MutationObserver((records) =>
      records.forEach((r) =>
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          const found = [...(n.matches("[data-reveal]") ? [n] : []), ...n.querySelectorAll("[data-reveal]")];
          found.forEach((i) => {
            if (i.classList.contains("is-in")) return;
            const b = i.getBoundingClientRect();
            if (b.top < window.innerHeight && b.bottom > 0) i.classList.add("is-in");
            else io.observe(i);
          });
        }),
      ),
    );
    mo.observe(el, { childList: true, subtree: true });
    // Reveal styles hide content only once this runs, so a script failure never leaves the page blank (see globals.css).
    document.documentElement.classList.add("fx-reveal");
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  // Magnetic buttons (delegated, so content added later works too).
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion() || !hasFinePointer()) return;
    let active: HTMLElement | null = null;
    const release = (m: HTMLElement) => {
      m.style.transition = "transform .8s cubic-bezier(.34,1.56,.64,1)";
      m.style.transform = "";
    };
    const move = (e: PointerEvent) => {
      const m = (e.target as Element | null)?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (active && active !== m) release(active);
      active = m;
      if (!m) return;
      const r = m.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      m.style.transition = "transform .25s cubic-bezier(.16,1,.3,1)";
      m.style.transform = `translate(${(dx * 0.3).toFixed(1)}px,${(dy * 0.4).toFixed(1)}px)`;
    };
    const leave = () => {
      if (active) release(active);
      active = null;
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div className="gx-curtain" aria-hidden="true">
        <span>
          <Logo leak className="gx-logo-curtain" />
        </span>
      </div>
      <div ref={root} className={`fx-root min-w-0 bg-ink font-sans text-canvas${loaded ? " is-loaded" : ""}`}>
        {children}
      </div>
    </>
  );
}
