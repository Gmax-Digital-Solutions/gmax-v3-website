"use client";

import { useEffect, useRef } from "react";
import { Btn } from "@/components/site/Btn";
import { routes } from "@/lib/links";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";

const POINTS = [
  { t: "We set it together", b: "We study your business first, then agree one number: the qualified leads, booked appointments or sales you should get in 90 days." },
  { t: "Defined your way", b: "“Qualified” means what counts for you, like a buyer in your price range or a booked consultation. Not clicks. Not spam." },
  { t: "We carry the risk", b: "Miss the target, and you stop paying our monthly fee while we keep working until we hit it." },
];

/** Guarantee: the 90-day bar fills as the section scrolls. Wording confirmed Dec 10, 2026: each client's target is set after the diagnosis and written into the proposal. */
export function Guarantee() {
  const root = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const f = fill.current;
    if (!el || !f) return;
    if (prefersReducedMotion()) {
      f.style.transform = "scaleX(1)";
      return;
    }
    let tgt = 0, cur = -1;
    const loop = scrollLoop(
      el,
      () => {
        const r = el.getBoundingClientRect();
        tgt = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height * 0.9)));
      },
      () => {
        let moving = false;
        if (cur < 0) cur = tgt;
        else [cur, moving] = approach(cur, tgt, 0.12);
        f.style.transform = `scaleX(${cur.toFixed(4)})`;
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <section
      ref={root}
      id="guarantee"
      className="guar relative isolate flex flex-col gap-[clamp(48px,6vw,80px)] px-gutter py-section"
    >
      <span className="mono text-teal" data-reveal="">
        Our guarantee
      </span>
      <h2 className="disp max-w-[1200px] text-[clamp(44px,6.4vw,96px)] leading-[.98]" data-reveal="" style={{ ["--d" as string]: "100ms" }}>
        <span className="text-teal">Your target, agreed in writing.</span> Hit in 90 days, or we keep working for free until it is.
      </h2>
      <div className="flex flex-col gap-3.5" data-reveal="" style={{ ["--d" as string]: "200ms" }}>
        <div className="relative h-1.5 overflow-hidden rounded-[3px] bg-panel">
          <span ref={fill} className="g-fill absolute inset-0 rounded-[3px]" style={{ background: "linear-gradient(90deg,#585DE1,#2ED8C3)", transform: "scaleX(0)" }} />
        </div>
        <div className="mono flex justify-between">
          <span className="text-indigo-300">Day 0</span>
          <span className="text-indigo-300">Day 45</span>
          <span className="text-teal">Day 90</span>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
        {POINTS.map((p, k) => (
          <div key={p.t} className="flex flex-col gap-3 border-t border-indigo-800 pt-6" data-reveal="" style={{ ["--d" as string]: `${k * 80}ms` }}>
            <span className="mono text-teal">0{k + 1}</span>
            <h3 className="disp text-[28px] leading-[30px] font-medium tracking-[-.02em]">{p.t}</h3>
            <p className="m-0 leading-6 text-indigo-300">{p.b}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-6" data-reveal="">
        <Btn href={routes.contact} arrow>
          Book a call
        </Btn>
        <span className="text-[14px] leading-[22px] text-indigo-300">Applies to Growth engine plans. Ad spend is paid directly to Google or Meta. Full terms are in your proposal.</span>
      </div>
    </section>
  );
}
