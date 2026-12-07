"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { Arrow } from "@/components/site/Arrow";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";
import { tick } from "@/lib/sound";

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/** Hero visual: opens out to full width and drifts slowly as you scroll. */
export function HeroVisual({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    let t = 0, c = 0, par = 0;
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        const r = el.getBoundingClientRect();
        t = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.7)));
        par = (r.top + r.height / 2 - vh / 2) * -0.1;
      },
      () => {
        let moving;
        [c, moving] = approach(c, t, 0.1);
        const ins = 1 - c;
        el.style.clipPath = `inset(${(ins * 6).toFixed(2)}% ${(ins * 4).toFixed(2)}% 0 ${(ins * 4).toFixed(2)}% round 28px)`;
        if (img.current) img.current.style.transform = `translate3d(0,${par.toFixed(1)}px,0) scale(${(1.1 - 0.08 * c).toFixed(4)})`;
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <div ref={box} className="hv">
      <div ref={img} className="hv-img">
        {children}
      </div>
    </div>
  );
}

/** "What's included" cards: a soft glow follows the pointer inside each card. */
export function SpotlightGrid({ items }: { items: { title: string; body: string }[] }) {
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const c = (e.target as Element).closest<HTMLElement>(".sp");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--x", `${(e.clientX - r.left).toFixed(0)}px`);
    c.style.setProperty("--y", `${(e.clientY - r.top).toFixed(0)}px`);
  };
  // Design stagger: two rows of three, the second row offset a little.
  const delays = [0, 90, 180, 60, 150, 240];
  return (
    <div className="sp-grid min-w-0 flex-[999_1_560px]" onPointerMove={move}>
      {items.map((it, i) => (
        <article key={it.title} className="sp" data-reveal="" style={d(delays[i % 6])}>
          <span className="sp-n mono">0{i + 1}</span>
          <h3 className="disp text-[24px] leading-7 font-medium tracking-[-.02em]">{it.title}</h3>
          <p className="m-0 leading-6 text-body">{it.body}</p>
        </article>
      ))}
    </div>
  );
}

/** "How it runs": steps rise like a staircase and each bar fills in turn as it scrolls into view. */
export function Staircase({ steps }: { steps: { title: string; body: string; time: string }[] }) {
  const root = useRef<HTMLDivElement>(null);

  // "lit" is toggled on the DOM, not through className, so React never wipes the reveal's "is-in" class.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll(".stp"));
    const all = prefersReducedMotion();
    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = all ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height * 0.9)));
      cards.forEach((c, i) => c.classList.toggle("lit", p > (i + 0.5) / cards.length));
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={root} className="stair">
      {steps.map((s, i) => (
        <article key={s.title} className="stp" data-reveal="" style={{ ...d(i * 110), ["--k" as string]: i }}>
          <span className="stp-bar">
            <i />
          </span>
          <div className="flex items-baseline justify-between gap-3">
            <span className="disp stp-n">0{i + 1}</span>
            <span className="mono text-teal">{s.time}</span>
          </div>
          <h3 className="disp text-[30px] leading-8 font-medium tracking-[-.02em]">{s.title}</h3>
          <p className="m-0 leading-6 text-indigo-300">{s.body}</p>
        </article>
      ))}
    </div>
  );
}

/** FAQ accordion: one answer open at a time (the first starts open), answers slide open. */
export function DetailFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="flex min-w-0 flex-[999_1_560px] flex-col border-b border-line" data-reveal="">
      {items.map((f, i) => {
        const on = open === i;
        const id = `sd-faq-${i}`;
        return (
          <div key={f.q} className={`fq ${on ? "open" : ""}`}>
            <h3 className="m-0">
              <button type="button" className="q" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? -1 : i)}>
                <span>
                  <span className="q-n">{String(i + 1).padStart(2, "0")}</span>
                  {f.q}
                </span>
                <span className="q-ic" aria-hidden="true" />
              </button>
            </h3>
            <div className="fa" id={id} role="region" aria-label={f.q} inert={!on}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** "Pairs well with": the other services as cards. */
export function RelatedServices({ items, href }: { items: { n: string; title: string; body: string }[]; href: string }) {
  return (
    <div className="rel-grid">
      {items.map((s, i) => (
        <Link key={s.title} className="rel" href={href} data-reveal="" style={d(i * 90)} onMouseEnter={tick}>
          <div className="flex items-center justify-between">
            <span className="mono text-teal">{s.n}</span>
            <span className="rel-ar" aria-hidden="true">
              <Arrow />
            </span>
          </div>
          <h3 className="disp text-[26px] leading-[30px] font-medium tracking-[-.02em]">{s.title}</h3>
          <p className="m-0 text-[15px] leading-[23px] text-indigo-300">{s.body}</p>
        </Link>
      ))}
    </div>
  );
}
