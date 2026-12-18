"use client";

import { useEffect, useRef } from "react";
import "./hero-engine.css";

const STAGES = [
  { title: "Build", sub: "Your website" },
  { title: "Launch", sub: "Tracking, Google & speed" },
  { title: "Generate", sub: "Ads, SEO & AI search" },
  { title: "Follow up", sub: "Instant replies & booking" },
];

/**
 * Services hero visual: an Indigo dot runs down the line past the four stages, then a new enquiry lifts in (~4.4s loop).
 * The markup is the finished state, so reduced motion shows every card, still. Motion runs only while on screen.
 */
export function HeroEngine() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("he-run", e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={root}
      className="he"
      role="img"
      aria-label="The engine in four stages: build your website, launch it, generate visitors and follow up, so new enquiries come in."
    >
      <span className="he-glow" />
      <span className="he-line">
        <span className="he-run-dot">
          <i />
        </span>
      </span>
      {STAGES.map((s, i) => (
        <div key={s.title} className="he-card" style={{ ["--n" as string]: i }}>
          <span className="mono w-6 flex-none text-indigo-300">0{i + 1}</span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="disp text-[20px] leading-6 font-semibold tracking-[-.02em] text-canvas">{s.title}</span>
            <span className="text-[14px] leading-5 text-indigo-300">{s.sub}</span>
          </span>
        </div>
      ))}
      <div className="he-card he-lead">
        <span className="flex min-w-0 flex-col gap-1">
          <span className="mono flex items-center gap-2.5 text-indigo-300">
            <span className="h-2 w-2 flex-none rounded-full bg-teal" />
            New enquiry · Just now
          </span>
          <span className="text-[15px] leading-[22px] text-canvas lg:max-xl:text-[14px]">Website form · Free site preview request</span>
        </span>
      </div>
    </div>
  );
}
