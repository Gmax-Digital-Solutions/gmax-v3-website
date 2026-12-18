"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { tick } from "@/lib/sound";
import { routes } from "@/lib/links";
import { STAGE_ART } from "./StageArt";
import "./stages.css";

/** The engine in four stages, matching our process. Only stages with `href` have a detail page; the rest are plain rows. */
const STAGES: { title: string; body: string; includes: string[]; tint: string; href?: string }[] = [
  {
    title: "Build",
    body: "A custom website designed around how your customers decide, then built to turn visits into enquiries.",
    includes: ["Research & strategy", "Custom design & build", "Copy that sells", "Fast on every phone"],
    tint: "rgba(88,93,225,.55)",
    href: routes.serviceDetail,
  },
  {
    title: "Launch",
    body: "Everything set up on day one so you can be found and every lead can be measured.",
    includes: ["Tracking & analytics", "Google Business Profile", "Local SEO foundations", "Speed & security checks"],
    tint: "rgba(0,132,121,.5)",
  },
  {
    title: "Generate",
    body: "Ads, search and AI-search visibility that bring the right people to your site.",
    includes: ["Paid ads & landing pages", "SEO & content", "AI-search visibility"],
    tint: "rgba(176,190,255,.42)",
  },
  {
    title: "Follow up",
    body: "Every enquiry answered fast and followed up until it books, with a monthly report on what’s working.",
    includes: ["Instant replies", "Automated email follow-up", "Booking & reminders", "Monthly reporting"],
    tint: "rgba(46,216,195,.45)",
  },
];

/** Stage rows. On a fine pointer, a preview card trails the cursor and wipes to the hovered stage (with reduced motion it sits still by the cursor). */
export function ServiceList() {
  const [svc, setSvc] = useState({ cur: -1, prev: -1 });
  const pv = useRef<HTMLDivElement>(null);
  const pvIn = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasFinePointer()) return;
    const reduced = prefersReducedMotion();
    let mx = -200, my = -200, px = -200, py = -200, vx = 0, raf = 0;
    const place = () => {
      if (!pv.current) return;
      pv.current.style.left = `${px.toFixed(1)}px`;
      pv.current.style.top = `${py.toFixed(1)}px`;
    };
    const loop = () => {
      // trails the cursor loosely and tilts with horizontal speed
      const nx = px + (mx - px) * 0.1;
      vx += (nx - px - vx) * 0.2;
      px = nx;
      py += (my - py) * 0.1;
      const tilt = Math.max(-12, Math.min(12, vx * 0.6));
      place();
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
      if (reduced) {
        px = mx;
        py = my;
        place();
      } else if (!raf) raf = requestAnimationFrame(loop);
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
      <section className={`svc-list flex flex-col px-gutter pb-section ${svc.cur >= 0 ? "dim" : ""}`} aria-labelledby="stages-label">
        <p id="stages-label" className="mono m-0 pb-6 text-indigo-300" data-reveal="">
          The engine, in four stages
        </p>
        {STAGES.map((s, i) => {
          const row = {
            className: "svc",
            "data-reveal": "",
            "data-svc": i,
            style: { ["--d" as string]: `${i * 80}ms`, ...(i === STAGES.length - 1 ? { borderBottom: "1px solid #25276E" } : {}) },
            onMouseEnter: tick,
          };
          const content = (
            <>
              <span className="mono w-12 text-teal">0{i + 1}</span>
              <h2 className="disp flex-[1_1_330px] text-[clamp(32px,3.6vw,52px)] leading-none font-semibold tracking-[-.03em]">{s.title}</h2>
              <div className="flex min-w-0 flex-[1_1_330px] flex-col gap-4">
                <p className="m-0 leading-6 text-indigo-300">{s.body}</p>
                <p className="mono m-0 text-indigo-300">
                  <span className="sr-only">Includes: </span>
                  {s.includes.map((it, k) => (
                    <Fragment key={it}>
                      <span className="inline-block">{k < s.includes.length - 1 ? `${it} ·` : it}</span>{" "}
                    </Fragment>
                  ))}
                </p>
              </div>
            </>
          );
          return s.href ? (
            <Link key={s.title} href={s.href} data-cursor="view" data-cursor-label="Open" {...row}>
              {content}
              <span className="sv-ar" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ) : (
            <div key={s.title} {...row}>
              {content}
              {/* keeps the columns in line with the linked row's arrow */}
              <span className="hidden w-14 flex-none min-[990px]:block" aria-hidden="true" />
            </div>
          );
        })}
      </section>

      <div ref={pv} className={`svc-pv stage-pv ${svc.cur >= 0 ? "on" : ""}`} aria-hidden="true">
        <div ref={pvIn} className="svc-pv-in">
          {STAGES.map((s, i) => {
            const Art = STAGE_ART[i];
            return (
              <div
                key={s.title}
                className={`svc-pv-slide stage-slide ${i === svc.cur ? "on" : i === svc.prev && svc.cur >= 0 ? "up" : ""}`}
                style={{ background: `radial-gradient(120% 100% at 30% 20%,${s.tint} 0%,#12131D 75%)` }}
              >
                <Art />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
