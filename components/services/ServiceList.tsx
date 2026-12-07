"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { tick } from "@/lib/sound";
import { routes } from "@/lib/links";

const SERVICES = [
  { title: "Web design & development", body: "Custom, high-converting websites that work as your online store and revenue engine.", tint: "rgba(88,93,225,.55)" },
  { title: "Lead generation", body: "Paid ads and landing funnels built to bring in high-quality leads, not just clicks.", tint: "rgba(46,216,195,.45)" },
  { title: "SEO & content", body: "Search and AI-search visibility so customers find you when they’re ready to buy.", tint: "rgba(176,190,255,.42)" },
  { title: "Email & retention", body: "Automated follow-up and nurture flows so no lead goes cold and customers come back.", tint: "rgba(0,132,121,.5)" },
  { title: "Analytics & optimisation", body: "Tracking, reporting and testing that turn every campaign into a better next one.", tint: "rgba(71,72,197,.55)" },
];

/** Service rows. On a fine pointer, a preview card trails the cursor and wipes to the hovered service. */
export function ServiceList() {
  const [svc, setSvc] = useState({ cur: -1, prev: -1 });
  const pv = useRef<HTMLDivElement>(null);
  const pvIn = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    let mx = -200, my = -200, px = -200, py = -200, vx = 0, raf = 0;
    const loop = () => {
      // trails the cursor loosely and tilts with horizontal speed
      const nx = px + (mx - px) * 0.1;
      vx += (nx - px - vx) * 0.2;
      px = nx;
      py += (my - py) * 0.1;
      const tilt = Math.max(-12, Math.min(12, vx * 0.6));
      if (pv.current) {
        pv.current.style.left = `${px.toFixed(1)}px`;
        pv.current.style.top = `${py.toFixed(1)}px`;
      }
      if (pvIn.current) pvIn.current.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
      raf = Math.abs(mx - px) + Math.abs(my - py) + Math.abs(vx) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const pick = (target: Element | null) => {
      const row = target?.closest?.("[data-svc]");
      const idx = row ? Number(row.getAttribute("data-svc")) : -1;
      setSvc((s) => (s.cur === idx ? s : { cur: idx, prev: s.cur }));
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      pick(e.target as Element | null);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    // Wheel scrolling moves the rows under a still pointer: re-check what's under it.
    const scroll = () => {
      if (mx >= 0) pick(document.elementFromPoint(mx, my));
    };
    const leave = () => setSvc((s) => (s.cur === -1 ? s : { cur: -1, prev: s.cur }));
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <section className={`svc-list flex flex-col px-gutter pb-section ${svc.cur >= 0 ? "dim" : ""}`} aria-label="Services">
        {SERVICES.map((s, i) => (
          <Link
            key={s.title}
            className="svc"
            href={routes.serviceDetail}
            data-reveal=""
            data-svc={i}
            data-cursor="view"
            data-cursor-label="Open"
            style={{ ["--d" as string]: `${i * 80}ms`, ...(i === SERVICES.length - 1 ? { borderBottom: "1px solid #25276E" } : {}) }}
            onMouseEnter={tick}
          >
            <span className="mono w-12 text-teal">0{i + 1}</span>
            <h2 className="disp flex-[1_1_360px] text-[clamp(32px,3.6vw,52px)] leading-none font-semibold tracking-[-.03em]">{s.title}</h2>
            <p className="m-0 flex-[1_1_360px] leading-6 text-indigo-300">{s.body}</p>
            <span className="sv-ar" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        ))}
      </section>

      <div ref={pv} className={`svc-pv ${svc.cur >= 0 ? "on" : ""}`} aria-hidden="true">
        <div ref={pvIn} className="svc-pv-in">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className={`svc-pv-slide ${i === svc.cur ? "on" : i === svc.prev && svc.cur >= 0 ? "up" : ""}`}
              style={{ background: `radial-gradient(120% 100% at 30% 20%,${s.tint} 0%,#12131D 75%)` }}
            >
              <span className="mono text-indigo-300">Illustration · {s.title}</span>
              <span className="text-[13px] leading-5 text-indigo-300 opacity-70">Made in your external tool</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
