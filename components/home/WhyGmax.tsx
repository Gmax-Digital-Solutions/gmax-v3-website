"use client";

import { useEffect, useRef, useState } from "react";
import { WHY_ILLUSTRATIONS, type WhyIllustrationKey } from "./WhyIllustrations";

const REASONS: { title: string; line: string; illustration: WhyIllustrationKey }[] = [
  { title: "We diagnose before we take your money", line: "We research your market and your customers first, and only take you on if we're confident we can grow your revenue.", illustration: "diagnose" },
  { title: "A website built to sell, not just to look good", line: "Every page is designed around one job: turning visitors into calls, bookings and enquiries.", illustration: "sell" },
  { title: "We build it and we fill it", line: "One team designs your website and runs the marketing that brings people to it, so nothing falls between two agencies.", illustration: "fill" },
  { title: "No lead goes cold", line: "Every enquiry is followed up fast, so the people your website brings in actually turn into customers.", illustration: "followUp" },
  { title: "See it before you commit", line: "Get a free preview of your new site within 5 days, before you pay for the build.", illustration: "preview" },
  { title: "Numbers you can see", line: "We track every campaign and show you what's working, then use it to make the next one better.", illustration: "numbers" },
  { title: "Real people, real answers", line: "Message us and you'll hear back within 24 hours, from the people actually working on your business.", illustration: "reply" },
  { title: "Only five founding clients in 2027", line: "We're keeping our first year small, so every client gets our full attention.", illustration: "founding" },
];
const N = REASONS.length;

/** "Why Gmax": eight reason cards. Arrow buttons, swipe/drag, or arrow keys on the track. */
export function WhyGmax() {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const go = (d: number) => setI((v) => (v + d + N) % N);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let startX: number | null = null;
    const down = (e: PointerEvent) => {
      startX = e.clientX;
    };
    const up = (e: PointerEvent) => {
      if (startX == null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) setI((v) => (v + (dx < 0 ? 1 : -1) + N) % N);
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <section id="about" className="flex flex-col gap-14 overflow-hidden bg-canvas py-section pl-gutter text-deep">
      <div className="flex flex-wrap items-end justify-between gap-8 pr-gutter">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-6">
          <span className="mono text-indigo-600" data-reveal="">
            Why Gmax
          </span>
          <h2 className="disp max-w-[880px] text-[clamp(34px,3.9vw,56px)] leading-[1.02] font-semibold tracking-[-.03em]" data-reveal="" style={{ ["--d" as string]: "100ms" }}>
            Turning websites into consistent and predictable revenue engines for your business.
          </h2>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous reason"
            aria-controls="why-track"
            onClick={() => go(-1)}
            className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-line bg-transparent text-deep"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M16 10H4M9 5l-5 5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next reason"
            aria-controls="why-track"
            onClick={() => go(1)}
            className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-0 bg-indigo text-white"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <div
        ref={track}
        id="why-track"
        data-cursor="drag"
        data-reveal=""
        role="group"
        aria-roledescription="carousel"
        aria-label={`Reasons to choose Gmax, ${i + 1} of ${N}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="touch-pan-y select-none"
        style={{ ["--d" as string]: "200ms" }}
      >
        <div className="flex gap-6 transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateX(-${i * 404}px)` }}>
          {REASONS.map(({ title, line, illustration }, idx) => {
            const Illustration = WHY_ILLUSTRATIONS[illustration];
            const n = String(idx + 1).padStart(2, "0");
            const active = idx === i;
            return (
              <article
                key={n}
                aria-hidden={!active}
                className="slide box-border flex h-[500px] flex-[0_0_380px] flex-col gap-6 rounded-3xl px-3 pt-3 pb-7"
                style={
                  active
                    ? { background: "#090A13", color: "#F8F9FF", opacity: 1 }
                    : { background: "#F0F1FA", color: "#12131D", opacity: idx < i || idx > i + 2 ? 0.45 : 1 }
                }
              >
                <div className="wi relative flex-1 overflow-hidden rounded-2xl" data-dark={active || undefined}>
                  <Illustration />
                </div>
                <div className="flex flex-col gap-2 px-4">
                  <span className="mono" style={{ color: active ? "#2ED8C3" : "#4748C5" }}>
                    {n} / 08
                  </span>
                  <h3 className="disp text-[26px] leading-[30px] font-medium tracking-[-.02em]">{title}</h3>
                  <p className="m-0 text-[14px] leading-[22px] opacity-75">{line}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="flex gap-2" aria-hidden="true">
        {Array.from({ length: N }, (_, idx) => (
          <span key={idx} className="h-1 rounded-sm transition-all duration-[400ms]" style={idx === i ? { width: 48, background: "#585DE1" } : { width: 16, background: "#E3E4ED" }} />
        ))}
      </div>
    </section>
  );
}
