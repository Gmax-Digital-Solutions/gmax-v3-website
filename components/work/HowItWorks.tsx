"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";

const STEPS = [
  { title: "Pick a website", body: "Browse the websites and choose the one that fits your business." },
  { title: "We make it yours", body: "Your brand, your content, your domain, plus lead capture and tracking set up." },
  { title: "Launch", body: "Go live fast, then add marketing to fill it with leads.", time: "3–4 weeks" },
];

/** "How it works": a line draws across as you scroll and lights each step it reaches. */
export function HowItWorks() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const paint = (p: number) => {
      if (line.current) line.current.style.transform = `scaleX(${p.toFixed(4)})`;
      steps.forEach((s, i) => s.classList.toggle("lit", p > i / steps.length + 0.02));
    };
    if (prefersReducedMotion()) {
      paint(1);
      return;
    }
    let t = 0, c = 0;
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        t = Math.min(1, Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.5)));
      },
      () => {
        let moving;
        [c, moving] = approach(c, t, 0.1);
        paint(c);
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <div ref={root} className="hw" data-reveal="">
      <div className="hw-line" aria-hidden="true">
        <i ref={line} />
      </div>
      {STEPS.map((s, i) => (
        <div key={s.title} className="hw-step" data-step={i}>
          <span className="hw-dot" />
          <span className="disp hw-n" aria-hidden="true">
            0{i + 1}
          </span>
          {s.time && <span className="mono text-indigo-600">{s.time}</span>}
          <h3 className="disp text-[30px] leading-8 font-medium tracking-[-.02em]">{s.title}</h3>
          <p className="m-0 max-w-[340px] leading-6 text-body">{s.body}</p>
        </div>
      ))}
    </div>
  );
}
