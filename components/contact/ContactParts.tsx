"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Immersive header: the image layer wipes in on load (.hdr-clip), drifts with scroll (×0.25)
 * and shifts slightly with the cursor (±12px / ±8px, fine pointers only). Loop runs only while on screen.
 */
export function ContactHeader({ media, children }: { media: ReactNode; children: ReactNode }) {
  const hdr = useRef<HTMLElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hdr.current;
    if (!el || prefersReducedMotion()) return;
    let sy = 0, px = 0, py = 0, ox = 0, oy = 0, raf = 0, visible = false;
    const paint = () => {
      ox += (px - ox) * 0.06;
      oy += (py - oy) * 0.06;
      if (img.current) img.current.style.transform = `translate3d(${ox.toFixed(2)}px,${(oy + sy).toFixed(2)}px,0) scale(1.04)`;
      const moving = Math.abs(px - ox) > 0.05 || Math.abs(py - oy) > 0.05;
      raf = visible && moving ? requestAnimationFrame(paint) : 0;
    };
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(paint);
    };
    const scroll = () => {
      const r = el.getBoundingClientRect();
      sy = Math.max(-r.height, Math.min(0, r.top)) * -0.25;
      if (img.current) img.current.style.transform = `translate3d(${ox.toFixed(2)}px,${(oy + sy).toFixed(2)}px,0) scale(1.04)`;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const inside = e.clientY > r.top && e.clientY < r.bottom;
      px = inside ? ((e.clientX - r.left) / r.width - 0.5) * -24 : 0;
      py = inside ? ((e.clientY - r.top) / r.height - 0.5) * -16 : 0;
      kick();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    });
    io.observe(el);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const fine = hasFinePointer();
    if (fine) window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <header ref={hdr} className="ct-hdr">
      <div className="hdr-clip" data-cursor="view">
        <div ref={img} className="ph hdr-img">
          {media}
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,10,19,.55)_0%,rgba(9,10,19,.1)_35%,rgba(9,10,19,.85)_100%)]" />
      </div>
      {children}
    </header>
  );
}

/** "Copy email" button: copies the address and confirms for 1.8s (announced politely). */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      className="copy self-start"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          /* clipboard blocked: the address is still on screen to copy by hand */
        }
        setCopied(true);
      }}
    >
      {copied ? "Copied ✓" : "Copy email"}
    </button>
  );
}
