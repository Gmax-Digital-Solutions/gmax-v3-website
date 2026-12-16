"use client";

import { gsap } from "gsap";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Btn } from "@/components/site/Btn";
import { routes } from "@/lib/links";
import { prefersReducedMotion } from "@/lib/motion";

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const compact = (n: number) => "$" + n.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 });

type Key = "v" | "c" | "l";
type Vals = Record<Key, number>;

const DEFAULTS: Vals = { v: 5000, c: 20, l: 10 };
const ROWS: { key: Key; label: string; min: number; max: number; step: number; fmt: (n: number) => string }[] = [
  { key: "v", label: "Average value of a new customer", min: 500, max: 50000, step: 500, fmt: money },
  { key: "c", label: "Leads you turn into customers", min: 5, max: 60, step: 1, fmt: (n) => `${n}%` },
  { key: "l", label: "Extra leads per month", min: 1, max: 50, step: 1, fmt: String },
];

const monthlyOf = ({ v, c, l }: Vals) => (v * c * l) / 100;

/* ---------- chart geometry (px) ---------- */
const H = 230;
const PAD = { l: 46, r: 8, t: 30, b: 30 };
const MONTHS = Array.from({ length: 12 }, (_, k) => k + 1);
const LINES = [1, 2, 3, 4]; // gridlines above zero
const TICKS = [1, 6, 12];
const DRAWN = 1000; // pathLength: GSAP rounds dash offsets to whole pixels, so 1 would jump

/** Round value of one gridline step, so the total always ends inside the chart. */
const gridStep = (yearly: number) => {
  const raw = (yearly * 1.04) / LINES.length;
  const pow = 10 ** Math.floor(Math.log10(raw));
  return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw;
};

/** A big number that is also a text field: click it, type, then Enter or click away to commit. Escape cancels. */
function ValueField({ row, value, onCommit }: { row: (typeof ROWS)[number]; value: number; onCommit: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const cancelled = useRef(false);

  const commit = () => {
    const n = Number((draft ?? "").replace(/[^0-9.]/g, ""));
    if (!cancelled.current && /\d/.test(draft ?? "") && Number.isFinite(n)) onCommit(Math.min(row.max, Math.max(row.min, Math.round(n))));
    cancelled.current = false;
    setDraft(null);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") cancelled.current = true;
    if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
  };

  return (
    <input
      className="cl-val"
      type="text"
      inputMode="numeric"
      autoComplete="off"
      aria-label={`${row.label}, type a value`}
      value={draft ?? row.fmt(value)}
      onFocus={(e) => {
        setDraft(String(value));
        const el = e.currentTarget;
        requestAnimationFrame(() => el.select());
      }}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={onKeyDown}
    />
  );
}

/** Lead value calculator: the visitor's own numbers, worked out live. Nothing is saved or sent. */
export function LeadCalculator() {
  const id = useId();
  const [vals, setVals] = useState<Vals>(DEFAULTS);
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLSpanElement>(null);
  const perMonth = useRef<HTMLSpanElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  /** What is on screen right now: the rolling total, and the charted total with its scale. */
  const shown = useRef({ total: monthlyOf(DEFAULTS) * 12, charted: monthlyOf(DEFAULTS) * 12, top: gridStep(monthlyOf(DEFAULTS) * 12) * LINES.length });
  const ready = useRef(false);

  const monthly = monthlyOf(vals);
  const yearly = monthly * 12;
  const step = gridStep(yearly);
  const target = useRef({ yearly, step });

  const paintTotal = () => {
    const { total } = shown.current;
    if (hero.current) {
      const text = money(total);
      hero.current.textContent = text;
      hero.current.style.setProperty("--chars", String(text.length)); // long totals shrink to fit the column
    }
    if (perMonth.current) perMonth.current.textContent = money(total / 12);
  };

  const paintChart = () => {
    const el = svg.current;
    if (!el) return;
    const W = Math.max(240, el.clientWidth);
    const { charted, top } = shown.current;
    const x = (m: number) => PAD.l + ((W - PAD.l - PAD.r) * (m - 1)) / 11;
    const y = (v: number) => H - PAD.b - (H - PAD.t - PAD.b) * (v / top);
    const set = (sel: string, attrs: Record<string, string | number>) =>
      el.querySelectorAll(sel).forEach((n) => Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v))));

    const line = MONTHS.map((m) => `${x(m).toFixed(1)} ${y((charted / 12) * m).toFixed(1)}`).join("L");
    el.setAttribute("viewBox", `0 0 ${W} ${H}`);
    set(".cl-line", { d: `M${line}` });
    set(".cl-area", { d: `M${x(1)} ${y(0)}L${line}L${x(12)} ${y(0)}Z` });
    set(".cl-grid path", { d: `M${PAD.l} 0H${W}` });
    TICKS.forEach((m) => set(`[data-m="${m}"]`, { x: m === 12 ? W : x(m) }));
    set(".cl-dot", { cx: x(12), cy: y(charted) });
    set(".cl-end", { x: W, y: y(charted) - 13 });
    el.querySelector(".cl-end")!.textContent = money(charted);
  };

  // Follow the inputs: numbers and chart points roll to the new totals over 0.6s.
  useEffect(() => {
    target.current = { yearly, step };
    if (!ready.current) return;
    const tween = gsap.to(shown.current, {
      total: yearly,
      charted: yearly,
      top: step * LINES.length,
      duration: prefersReducedMotion() ? 0 : 0.6,
      ease: "power3.out",
      overwrite: true,
      onUpdate: () => {
        paintTotal();
        paintChart();
      },
    });
    return () => {
      tween.kill();
    };
  }, [yearly, step]);

  // First view, once: the panel rises, the total counts up from 0 and the line draws.
  useEffect(() => {
    const el = root.current;
    const chart = svg.current;
    if (!el || !chart) return;
    const ro = new ResizeObserver(paintChart);
    ro.observe(chart);
    const settle = () => {
      const t = target.current;
      Object.assign(shown.current, { total: t.yearly, charted: t.yearly, top: t.step * LINES.length });
      paintTotal();
      paintChart();
    };
    settle();

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      ready.current = true;
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const state = shown.current;
      const run = () => {
        state.total = 0;
        paintTotal();
        tl.play();
        // Counts to whatever the inputs say when it starts; a change during the count takes over from there.
        gsap.to(state, { total: target.current.yearly, duration: 1.6, delay: 0.5, ease: "power3.out", onUpdate: paintTotal });
        ready.current = true;
      };
      const tl = gsap
        .timeline({ paused: true })
        .fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", clearProps: "opacity,transform" })
        .fromTo(q(".cl-line"), { strokeDashoffset: DRAWN }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0.5)
        .fromTo(q(".cl-area"), { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.inOut" }, 1.2)
        .fromTo(q(".cl-dot, .cl-end"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.inOut" }, 1.9);
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          run();
        },
        { rootMargin: "0px 0px -18% 0px" },
      );
      io.observe(el);
      return () => {
        io.disconnect();
        gsap.killTweensOf(state);
        ready.current = false;
        settle();
      };
    });
    return () => {
      ro.disconnect();
      mm.revert();
    };
  }, []);

  const set = (key: Key, n: number) => setVals((p) => ({ ...p, [key]: n }));

  return (
    <div ref={root} className="cl">
      <div className="cl-in">
        {ROWS.map((r) => {
          const value = vals[r.key];
          return (
            <div key={r.key} className="cl-row">
              <label htmlFor={`${id}${r.key}`}>{r.label}</label>
              <ValueField row={r} value={value} onCommit={(n) => set(r.key, n)} />
              <input
                id={`${id}${r.key}`}
                type="range"
                name={r.key}
                min={r.min}
                max={r.max}
                step={r.step}
                value={value}
                aria-valuetext={r.fmt(value)}
                style={{ ["--p" as string]: (value - r.min) / (r.max - r.min) }}
                onChange={(e) => set(r.key, Number(e.target.value))}
              />
            </div>
          );
        })}
        <p className="cl-formula">
          <span>{money(vals.v)}</span> <span>× {vals.c}%</span> <span>× {vals.l} {vals.l === 1 ? "lead" : "leads"}</span> <b>= {money(monthly)} / month</b>
        </p>
        <p className="cl-note">An estimate from your own numbers, not a promise of results.</p>
      </div>

      <div className="cl-out">
        <div>
          <span className="mono text-body">Extra revenue · 12 months</span>
          <div className="cl-hero" aria-hidden="true">
            <span ref={hero}>{money(monthlyOf(DEFAULTS) * 12)}</span>
          </div>
          <p className="cl-month" aria-hidden="true">
            That&apos;s{" "}
            <span ref={perMonth} className="text-ink">
              {money(monthlyOf(DEFAULTS))}
            </span>{" "}
            a month
          </p>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {money(yearly)} in 12 months. That&apos;s {money(monthly)} a month.
          </p>
        </div>

        <svg ref={svg} className="cl-chart" viewBox={`0 0 560 ${H}`} height={H} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#585DE1" stopOpacity=".22" />
              <stop offset="1" stopColor="#585DE1" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, ...LINES].map((n) => {
            const y = H - PAD.b - ((H - PAD.t - PAD.b) * n) / LINES.length;
            return (
              <g key={n}>
                <g className="cl-grid" transform={`translate(0 ${y})`}>
                  <path d={`M${PAD.l} 0H560`} />
                </g>
                <text x="0" y={y + 3.5}>
                  {n ? compact(step * n) : "$0"}
                </text>
              </g>
            );
          })}
          {TICKS.map((m) => (
            <text key={m} data-m={m} y={H - 6} textAnchor={m === 12 ? "end" : m === 1 ? "start" : "middle"}>
              M{m}
            </text>
          ))}
          <path className="cl-area" fill={`url(#${id}g)`} />
          <path className="cl-line" pathLength={DRAWN} strokeDasharray={`${DRAWN} ${DRAWN * 2}`} strokeDashoffset={0} />
          <circle className="cl-dot" r="5" />
          <text className="cl-end" textAnchor="end" />
        </svg>

        <div className="cl-cta">
          <Btn href={routes.preview} arrow>
            Get my free site preview
          </Btn>
          <span>See it built for your business in 5 days.</span>
        </div>
      </div>
    </div>
  );
}
