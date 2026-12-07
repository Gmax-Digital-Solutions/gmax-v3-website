"use client";

import { useEffect, useRef, useState } from "react";
import { Btn } from "@/components/site/Btn";
import { routes } from "@/lib/links";
import { prefersReducedMotion } from "@/lib/motion";

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

const SLIDERS = [
  { key: "v", label: "Average value of a new customer", min: 500, max: 50000, step: 500, fmt: money },
  { key: "c", label: "Leads you turn into customers", min: 5, max: 60, step: 1, fmt: (n: number) => `${n}%` },
  { key: "l", label: "Extra leads per month", min: 1, max: 50, step: 1, fmt: (n: number) => String(n) },
] as const;

type Vals = { v: number; c: number; l: number };

/** Lead value calculator: the visitor's own numbers, worked out live. Nothing is saved or sent. */
export function LeadCalculator() {
  const [vals, setVals] = useState<Vals>({ v: 5000, c: 20, l: 10 });
  const outY = useRef<HTMLSpanElement>(null);
  const outM = useRef<HTMLSpanElement>(null);
  const yr = useRef<HTMLDivElement>(null);
  const cur = useRef({ y: 120000, m: 10000 });

  // Tween the outputs toward the new totals (600ms ease-out cubic), written straight to the DOM.
  useEffect(() => {
    const m = vals.v * (vals.c / 100) * vals.l;
    const to = { y: m * 12, m };
    const from = { ...cur.current };
    const dur = prefersReducedMotion() ? 0 : 600;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = dur ? Math.min(1, (now - t0) / dur) : 1;
      const e = 1 - Math.pow(1 - p, 3);
      cur.current = { y: from.y + (to.y - from.y) * e, m: from.m + (to.m - from.m) * e };
      if (outY.current) outY.current.textContent = money(cur.current.y);
      if (outM.current) outM.current.textContent = money(cur.current.m);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [vals]);

  // Bars pop again when the visitor lets go of a slider.
  const replay = () => {
    const el = yr.current;
    if (!el || prefersReducedMotion()) return;
    el.classList.remove("go");
    void el.offsetWidth;
    el.classList.add("go");
  };

  const total = vals.v * (vals.c / 100) * vals.l;
  return (
    <div className="cl" data-reveal="">
      <div className="cl-in">
        {SLIDERS.map((s) => {
          const value = vals[s.key];
          return (
            <label key={s.key} className="cl-row">
              <span className="cl-lab">
                {s.label} <output>{s.fmt(value)}</output>
              </span>
              <input
                type="range"
                name={s.key}
                min={s.min}
                max={s.max}
                step={s.step}
                value={value}
                aria-valuetext={s.fmt(value)}
                style={{ ["--p" as string]: `${(((value - s.min) / (s.max - s.min)) * 100).toFixed(1)}%` }}
                onChange={(e) => setVals((v) => ({ ...v, [s.key]: Number(e.target.value) }))}
                onPointerUp={replay}
                onKeyUp={replay}
              />
            </label>
          );
        })}
        <p className="m-0 text-[13px] leading-5 text-body">An estimate from your own numbers, not a promise of results.</p>
      </div>
      <div className="cl-out">
        <div className="flex flex-col gap-2.5" aria-live="polite" aria-atomic="true">
          <span className="mono text-indigo-300">Extra revenue in a year</span>
          <span className="sr-only">{money(total * 12)}</span>
          <span ref={outY} className="cl-big" aria-hidden="true">
            $120,000
          </span>
          <span className="text-indigo-300">
            That’s{" "}
            <span ref={outM} className="cl-mo" aria-hidden="true">
              $10,000
            </span>
            <span className="sr-only">{money(total)}</span> a month
          </span>
        </div>
        <div className="flex flex-col gap-2.5">
          <div ref={yr} className="cl-yr" aria-hidden="true">
            {Array.from({ length: 12 }, (_, k) => (
              <i key={k} style={{ ["--m" as string]: k + 1 }} />
            ))}
          </div>
          <div className="mono flex justify-between">
            <span className="text-body">Month 1</span>
            <span className="text-body">Month 12</span>
          </div>
        </div>
        <Btn href={routes.preview} arrow className="self-start">
          Get my free site preview
        </Btn>
      </div>
    </div>
  );
}
