"use client";

import { gsap } from "gsap";
import { useEffect, useRef, type ComponentType, type ReactNode } from "react";

/**
 * The eight "Why Gmax" illustrations. Each one is drawn in its FINAL frame, so reduced motion (and no JS) simply shows
 * that. The a-* classes are animation hooks only, with no CSS. Otherwise `build` sets the opening state and adds the steps to a looping timeline that only runs while the card
 * is on screen. Colours come from the .wi variables in home.css, which switch when the card turns dark.
 */
type Select = (selector: string) => Element[];
type Build = (tl: gsap.core.Timeline, q: Select) => void;

/** Seconds the finished picture rests before the loop clears and starts again. */
const HOLD = 1.75;

/** A stroke that can draw itself: offset 0 is fully drawn, UNDRAWN is fully hidden (past the dash, so no round-cap dot).
    Paths are measured as 1000 long, not 1, because GSAP rounds dash offsets to whole pixels. */
const DRAW = { pathLength: 1000, strokeDasharray: "1000 2000", strokeDashoffset: 0 } as const;
const UNDRAWN = 1050;

function Illustration({ build, children }: { build: Build; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { duration: 0.8, ease: "power2.inOut" } });
      build(tl, gsap.utils.selector(svg));
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.35 });
      io.observe(svg);
      return () => io.disconnect();
    });
    return () => mm.revert();
  }, [build]);

  return (
    <svg ref={ref} className="absolute inset-0 h-full w-full" viewBox="0 0 356 270" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

/* 01 · A magnifier reads a business card, stops, and a check draws in the lens. */
const buildDiagnose: Build = (tl, q) => {
  const glass = q(".a-glass");
  gsap.set(glass, { x: -138, y: -62 });
  gsap.set(q(".a-disc"), { opacity: 0 });
  gsap.set(q(".a-check"), { strokeDashoffset: UNDRAWN });
  tl.to(glass, { x: 0, y: -60, duration: 1.6 }, 0.3)
    .to(glass, { x: -124, y: -6, duration: 1.5 })
    .to(glass, { x: 0, y: 0, duration: 1.5 })
    .to(q(".a-disc"), { opacity: 1, duration: 0.6 }, "+=.4")
    .to(q(".a-check"), { strokeDashoffset: 0, duration: 0.8 })
    .to(q(".a-disc, .a-check"), { opacity: 0, duration: 0.6 }, `+=${HOLD}`)
    .to(glass, { x: -138, y: -62, duration: 1.5 }, "<.2");
};
function Diagnose() {
  return (
    <Illustration build={buildDiagnose}>
      <rect x="54" y="52" width="236" height="150" rx="14" className="wi-card" />
      <rect x="74" y="72" width="36" height="36" rx="9" className="wi-soft" />
      <rect x="124" y="76" width="96" height="9" rx="4.5" className="wi-ink" />
      <rect x="124" y="94" width="64" height="7" rx="3.5" className="wi-bar" />
      <rect x="74" y="132" width="128" height="7" rx="3.5" className="wi-bar" />
      <rect x="74" y="150" width="150" height="7" rx="3.5" className="wi-bar" />
      <rect x="74" y="168" width="92" height="7" rx="3.5" className="wi-bar" />
      <g className="a-glass">
        <path d="M256 182l28 28" className="wi-line" strokeWidth="8" strokeLinecap="round" />
        <circle cx="234" cy="160" r="30" className="wi-lens" strokeWidth="4" />
        <circle cx="234" cy="160" r="22" fill="#090A13" className="a-disc" />
        <path d="M224 161l7 7 14-15" stroke="#2ED8C3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="a-check" {...DRAW} />
      </g>
    </Illustration>
  );
}

/* 02 · The page's button pulses once and a lead slides out from behind the page. */
const buildSell: Build = (tl, q) => {
  gsap.set(q(".a-ring"), { opacity: 0, transformOrigin: "50% 50%" });
  gsap.set(q(".a-btn"), { transformOrigin: "50% 50%" });
  gsap.set(q(".a-chip"), { x: -118, opacity: 0 });
  tl.to(q(".a-btn"), { scale: 1.1, duration: 0.6 }, 0.8)
    .set(q(".a-ring"), { opacity: 0.7 }, "<.3")
    .to(q(".a-ring"), { scaleX: 1.35, scaleY: 1.9, opacity: 0, duration: 1.1 }, "<")
    .to(q(".a-btn"), { scale: 1, duration: 0.6 }, "<.3")
    .set(q(".a-chip"), { opacity: 1 })
    .to(q(".a-chip"), { x: 0, duration: 1.2 })
    .to(q(".a-chip"), { x: -118, duration: 1 }, `+=${HOLD}`);
};
function Sell() {
  return (
    <Illustration build={buildSell}>
      <g className="a-chip">
        <rect x="220" y="182" width="104" height="32" rx="16" className="wi-card" />
        <circle cx="238" cy="198" r="4" fill="#2ED8C3" />
        <text x="249" y="201.5" className="wi-label">NEW LEAD</text>
      </g>
      <rect x="34" y="28" width="178" height="214" rx="14" className="wi-card" />
      <rect x="48" y="42" width="30" height="8" rx="4" className="wi-ink" />
      <rect x="144" y="42" width="22" height="8" rx="4" className="wi-bar" />
      <rect x="174" y="42" width="22" height="8" rx="4" className="wi-bar" />
      <path d="M34 62h178" className="wi-edge" />
      <rect x="48" y="76" width="150" height="64" rx="8" className="wi-soft" />
      <rect x="48" y="154" width="120" height="8" rx="4" className="wi-ink" />
      <rect x="48" y="170" width="92" height="6" rx="3" className="wi-bar" />
      <rect x="120" y="186" width="78" height="24" rx="12" className="wi-line a-ring" strokeWidth="1.5" opacity="0" />
      <g className="a-btn">
        <rect x="120" y="186" width="78" height="24" rx="12" fill="#585DE1" />
        <rect x="141" y="195.5" width="36" height="5" rx="2.5" fill="#FFFFFF" />
      </g>
      <rect x="48" y="222" width="64" height="6" rx="3" className="wi-bar" />
    </Illustration>
  );
}

/* 03 · Three streams of traffic flow into the site. The dots are round-capped, near-zero dashes sliding along the lines. */
const FLOWS = ["M14 52C70 52 74 112 138 112", "M14 140H138", "M14 228C70 228 74 168 138 168"];
const buildFill: Build = (tl, q) => {
  const lines = q(".a-flow");
  const dots = q(".a-dot");
  gsap.set(lines, { strokeDashoffset: UNDRAWN });
  gsap.set(dots, { strokeDashoffset: 0, opacity: 0 });
  gsap.set(q(".a-live"), { opacity: 0 });
  const ride = { strokeDashoffset: -999, duration: 2, stagger: 0.35 };
  tl.to(lines, { strokeDashoffset: 0, duration: 1.4, stagger: 0.2 }, 0.2)
    .addLabel("one", "-=.4")
    .to(dots, { opacity: 1, duration: 0.5, stagger: 0.35 }, "one")
    .to(dots, ride, "one")
    .to(dots, { opacity: 0, duration: 0.5, stagger: 0.35 }, "one+=1.8")
    .set(dots, { strokeDashoffset: 0 })
    .addLabel("two")
    .to(dots, { opacity: 1, duration: 0.5, stagger: 0.35 }, "two")
    .to(dots, ride, "two")
    .to(q(".a-live"), { opacity: 1, duration: 0.7 }, "-=.3")
    .to([...lines, ...dots, ...q(".a-live")], { opacity: 0, duration: 0.8 }, `+=${HOLD}`);
};
function Fill() {
  return (
    <Illustration build={buildFill}>
      <rect x="103" y="66" width="214" height="148" rx="14" className="wi-card" />
      <path d="M103 90h214" className="wi-edge" />
      <circle cx="118" cy="78" r="3" className="wi-bar" />
      <circle cx="129" cy="78" r="3" className="wi-bar" />
      <circle cx="140" cy="78" r="3" className="wi-bar" />
      <rect x="160" y="106" width="141" height="50" rx="8" className="wi-soft" />
      <rect x="160" y="168" width="96" height="8" rx="4" className="wi-ink" />
      <rect x="160" y="184" width="70" height="6" rx="3" className="wi-bar" />
      <circle cx="293" cy="186" r="6" fill="#2ED8C3" className="a-live" />
      {FLOWS.map((d) => (
        <path key={d} d={d} className="wi-line a-flow" strokeWidth="1.5" {...DRAW} />
      ))}
      {FLOWS.map((d) => (
        <path key={d} d={d} className="wi-line a-dot" strokeWidth="9" strokeLinecap="round" pathLength={1000} strokeDasharray="1 3000" strokeDashoffset={-999} />
      ))}
    </Illustration>
  );
}

/* 04 · A lead moves from NEW to CONTACTED to BOOKED. */
const COLUMNS = ["NEW", "CONTACTED", "BOOKED"];
const buildFollowUp: Build = (tl, q) => {
  const lead = q(".a-lead");
  gsap.set(lead, { x: -212, opacity: 0 });
  gsap.set(q(".a-won"), { opacity: 0 });
  tl.to(lead, { opacity: 1, duration: 0.6 }, 0.3)
    .to(lead, { x: -106, duration: 1.2 }, "+=.7")
    .to(lead, { x: 0, duration: 1.2 }, "+=.7")
    .to(q(".a-won"), { opacity: 1, duration: 0.6 }, "+=.1")
    .to(lead, { opacity: 0, duration: 0.7 }, `+=${HOLD}`);
};
function FollowUp() {
  return (
    <Illustration build={buildFollowUp}>
      {COLUMNS.map((label, k) => (
        <g key={label} transform={`translate(${24 + k * 106} 38)`}>
          <rect width="96" height="194" rx="12" className="wi-col" />
          <text x="48" y="23" textAnchor="middle" className="wi-label">{label}</text>
          <path d="M10 36h76" className="wi-edge" />
        </g>
      ))}
      <g className="a-lead">
        <rect x="244" y="86" width="80" height="66" rx="10" className="wi-card" />
        <circle cx="259" cy="102" r="5" fill="#585DE1" />
        <circle cx="259" cy="102" r="5.5" fill="#2ED8C3" className="a-won" />
        <rect x="272" y="99" width="40" height="6" rx="3" className="wi-ink" />
        <rect x="254" y="119" width="58" height="5" rx="2.5" className="wi-bar" />
        <rect x="254" y="132" width="40" height="5" rx="2.5" className="wi-bar" />
      </g>
    </Illustration>
  );
}

/* 05 · A browser window draws itself in, then the preview tag appears. */
const buildPreview: Build = (tl, q) => {
  const strokes = q(".a-draw");
  gsap.set(strokes, { strokeDashoffset: UNDRAWN });
  gsap.set(q(".a-fill"), { opacity: 0 });
  gsap.set(q(".a-tag"), { opacity: 0, y: 10 });
  tl.to(strokes, { strokeDashoffset: 0, duration: 1, stagger: 0.5 }, 0.2)
    .to(q(".a-fill"), { opacity: 1, duration: 0.8 }, "-=.6")
    .to(q(".a-tag"), { opacity: 1, y: 0, duration: 0.8 }, "+=.2")
    .to([...strokes, ...q(".a-fill"), ...q(".a-tag")], { opacity: 0, duration: 0.8 }, `+=${HOLD}`);
};
function Preview() {
  return (
    <Illustration build={buildPreview}>
      <rect x="54" y="36" width="248" height="178" rx="14" className="wi-line a-draw" strokeWidth="2" {...DRAW} />
      <path d="M54 62h248" className="wi-line a-draw" strokeWidth="2" {...DRAW} />
      <g className="a-fill">
        <circle cx="70" cy="49" r="3" className="wi-soft" />
        <circle cx="81" cy="49" r="3" className="wi-soft" />
        <circle cx="92" cy="49" r="3" className="wi-soft" />
        <rect x="72" y="78" width="212" height="62" rx="8" className="wi-soft" />
      </g>
      <rect x="72" y="78" width="212" height="62" rx="8" className="wi-line a-draw" strokeWidth="2" {...DRAW} />
      <path d="M74 160h128" className="wi-stroke a-draw" strokeWidth="7" strokeLinecap="round" {...DRAW} />
      <path d="M74 178h92" className="wi-stroke-soft a-draw" strokeWidth="5" strokeLinecap="round" {...DRAW} />
      <path d="M74 194h64" className="wi-stroke-soft a-draw" strokeWidth="5" strokeLinecap="round" {...DRAW} />
      <g className="a-tag">
        <rect x="178" y="198" width="146" height="32" rx="16" className="wi-card" />
        <circle cx="196" cy="214" r="4" fill="#2ED8C3" />
        <text x="207" y="217.5" className="wi-label">PREVIEW · DAY 5</text>
      </g>
    </Illustration>
  );
}

/* 06 · A first line rises and holds, then a second, higher one draws in Teal. */
const buildNumbers: Build = (tl, q) => {
  const lines = q(".a-first, .a-second");
  gsap.set(lines, { strokeDashoffset: UNDRAWN });
  gsap.set(q(".a-end"), { opacity: 0 });
  tl.to(q(".a-first"), { strokeDashoffset: 0, duration: 1.8 }, 0.3)
    .to(q(".a-second"), { strokeDashoffset: 0, duration: 2 }, "+=1")
    .to(q(".a-end"), { opacity: 1, duration: 0.5 }, "-=.3")
    .to([...lines, ...q(".a-end")], { opacity: 0, duration: 0.8 }, `+=${HOLD}`);
};
function Numbers() {
  return (
    <Illustration build={buildNumbers}>
      <rect x="40" y="32" width="276" height="206" rx="14" className="wi-card" />
      {[72, 112, 152, 192].map((y) => (
        <path key={y} d={`M62 ${y}h232`} className="wi-edge" />
      ))}
      {[72, 126, 180, 234, 284].map((x) => (
        <rect key={x} x={x - 8} y="212" width="16" height="5" rx="2.5" className="wi-bar" />
      ))}
      <path d="M72 188L126 178L180 182L234 160L284 150" className="wi-line a-first" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" {...DRAW} />
      <path d="M72 166L126 146L180 134L234 98L284 70" stroke="#2ED8C3" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="a-second" {...DRAW} />
      <circle cx="284" cy="70" r="6" fill="#2ED8C3" className="a-end" />
    </Illustration>
  );
}

/* 07 · Someone is typing, then the reply arrives. */
const buildReply: Build = (tl, q) => {
  const dots = q(".a-type");
  gsap.set(q(".a-ask, .a-reply"), { opacity: 0, y: 12 });
  gsap.set(dots, { opacity: 0.35 });
  tl.to(q(".a-ask"), { opacity: 1, y: 0 }, 0.2);
  for (let k = 0; k < 2; k++) {
    tl.to(dots, { opacity: 1, duration: 0.5, stagger: 0.25 }, k ? "-=.2" : ">").to(dots, { opacity: 0.35, duration: 0.5, stagger: 0.25 }, "-=.5");
  }
  tl.to(dots, { opacity: 1, duration: 0.5 })
    .to(q(".a-reply"), { opacity: 1, y: 0, duration: 0.9 }, "<.2")
    .to(q(".a-ask, .a-reply"), { opacity: 0, duration: 0.8 }, `+=${HOLD}`);
};
function Reply() {
  return (
    <Illustration build={buildReply}>
      <g className="a-ask">
        <path d="M62 56h84a18 18 0 0 1 18 18v20a18 18 0 0 1-18 18H44V74a18 18 0 0 1 18-18z" className="wi-card" />
        <circle cx="84" cy="84" r="5" className="wi-dot a-type" />
        <circle cx="104" cy="84" r="5" className="wi-dot a-type" />
        <circle cx="124" cy="84" r="5" className="wi-dot a-type" />
      </g>
      <g className="a-reply">
        <path d="M138 136h156a18 18 0 0 1 18 18v60H138a18 18 0 0 1-18-18v-42a18 18 0 0 1 18-18z" fill="#585DE1" />
        <circle cx="146" cy="163" r="6" fill="#2ED8C3" />
        <rect x="162" y="159" width="126" height="8" rx="4" fill="#FFFFFF" />
        <rect x="162" y="181" width="88" height="8" rx="4" fill="#B0BEFF" />
      </g>
    </Illustration>
  );
}

/* 08 · Five founding slots: two Indigo, one Teal, two open. */
const SLOTS = [0, 1, 2, 3, 4].map((k) => 29 + k * 61);
const SLOT_FILLS = ["#585DE1", "#585DE1", "#2ED8C3"];
const buildFounding: Build = (tl, q) => {
  const fills = q(".a-slot");
  gsap.set(fills, { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" });
  tl.to(fills, { opacity: 1, scale: 1, duration: 0.9, stagger: 0.7 }, 0.5).to(fills, { opacity: 0, duration: 0.8 }, `+=${HOLD}`);
};
function Founding() {
  return (
    <Illustration build={buildFounding}>
      {SLOTS.map((x) => (
        <rect key={x} x={x} y="98" width="54" height="74" rx="16" className="wi-slot" />
      ))}
      {SLOT_FILLS.map((fill, k) => (
        <rect key={SLOTS[k]} x={SLOTS[k]} y="98" width="54" height="74" rx="16" fill={fill} className="a-slot" />
      ))}
    </Illustration>
  );
}

export const WHY_ILLUSTRATIONS = {
  diagnose: Diagnose,
  sell: Sell,
  fill: Fill,
  followUp: FollowUp,
  preview: Preview,
  numbers: Numbers,
  reply: Reply,
  founding: Founding,
} satisfies Record<string, ComponentType>;

export type WhyIllustrationKey = keyof typeof WHY_ILLUSTRATIONS;
