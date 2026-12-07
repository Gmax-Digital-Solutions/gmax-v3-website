"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { getLenis } from "@/lib/lenis";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";
import { useWordFill } from "@/components/site/useWordFill";
import type { Result } from "@/lib/case-studies";

/** Adds "is-in" once the element is 12% in view (classList, so React never wipes it). */
function useInView(ref: React.RefObject<HTMLElement | null>, onIn?: (el: HTMLElement) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("is-in");
        onIn?.(el);
        io.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, onIn]);
}

/** Featured case study: opens from an inset frame to full size as it scrolls in; the image drifts slower than the page. */
export function FeaturedCard({ href, label, visual, children }: { href: string; label: string; visual: ReactNode; children: ReactNode }) {
  const card = useRef<HTMLAnchorElement>(null);
  const img = useRef<HTMLDivElement>(null);
  useInView(card);

  useEffect(() => {
    const el = card.current;
    if (!el || prefersReducedMotion()) return;
    let t = 0, c = 0, par = 0;
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        const r = el.getBoundingClientRect();
        t = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        par = (r.top + r.height / 2 - vh / 2) * -0.12;
      },
      () => {
        let moving;
        [c, moving] = approach(c, t, 0.1);
        const ins = 1 - c;
        el.style.clipPath = `inset(${(ins * 7).toFixed(2)}% ${(ins * 5).toFixed(2)}% 0 ${(ins * 5).toFixed(2)}% round 32px)`;
        if (img.current) img.current.style.transform = `translate3d(0,${par.toFixed(1)}px,0) scale(${(1.12 - 0.08 * c).toFixed(4)})`;
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <Link ref={card} className="ft" href={href} data-cursor="view" data-cursor-label="Read" aria-label={label}>
      <div ref={img} className="ft-img">
        {visual}
      </div>
      <div className="ft-scrim" />
      <div className="ft-body">{children}</div>
    </Link>
  );
}

/** "How we tell the story": the top line fills with scroll. */
export function StoryLine({ children }: { children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const paint = (v: number) => {
      if (line.current) line.current.style.transform = `scaleX(${v.toFixed(4)})`;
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
        t = Math.min(1, Math.max(0, (vh * 0.9 - el.getBoundingClientRect().top) / (vh * 0.5)));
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
    <div ref={row} className="st-row">
      <div className="st-line" aria-hidden="true">
        <i ref={line} />
      </div>
      {children}
    </div>
  );
}

const CHAPTERS = ["01 · Challenge", "02 · Approach", "03 · Results"];

/**
 * The story: a chapter rail stays pinned while you read. The pill follows the chapter in view,
 * the bottom line shows reading progress, and each button jumps to its chapter ([data-chapter="i"]).
 */
export function StoryArticle({ children }: { children: ReactNode }) {
  const art = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const prog = useRef<HTMLSpanElement>(null);
  const [chapter, setChapter] = useState(0);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  const place = useCallback(() => {
    const t = tabs.current[chapter];
    if (t) setPill({ left: t.offsetLeft, width: t.offsetWidth });
  }, [chapter]);

  useLayoutEffect(() => {
    place();
    const t = setTimeout(place, 600); // again once fonts have settled
    window.addEventListener("resize", place);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", place);
    };
  }, [place]);

  useEffect(() => {
    const el = art.current;
    if (!el) return;
    const chapters = Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]"));
    const reduce = prefersReducedMotion();
    let t = 0, c = 0;
    const paint = (v: number) => {
      if (prog.current) prog.current.style.transform = `scaleX(${v.toFixed(4)})`;
    };
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        const r = el.getBoundingClientRect();
        t = Math.min(1, Math.max(0, (vh * 0.3 - r.top) / Math.max(1, r.height - vh * 0.6)));
        let n = 0;
        chapters.forEach((ch, i) => {
          if (ch.getBoundingClientRect().top < vh * 0.45) n = i;
        });
        setChapter(n);
      },
      () => {
        if (reduce) {
          paint(t);
          return false;
        }
        let moving;
        [c, moving] = approach(c, t, 0.15);
        paint(c);
        return moving;
      },
    );
    return loop.stop;
  }, []);

  const go = (i: number) => {
    const ch = art.current?.querySelector<HTMLElement>(`[data-chapter="${i}"]`);
    if (!ch) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(ch);
    else ch.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    ch.focus({ preventScroll: true });
  };

  return (
    <article ref={art} className="relative">
      <nav className="rail" aria-label="Chapters">
        <div className="rail-in">
          <span className="rail-pill" aria-hidden="true" style={pill ?? { left: 6, width: 0 }} />
          {CHAPTERS.map((label, i) => (
            <button
              key={label}
              ref={(b) => {
                tabs.current[i] = b;
              }}
              type="button"
              aria-current={i === chapter ? "true" : undefined}
              onClick={() => go(i)}
            >
              {label}
            </button>
          ))}
          <span ref={prog} className="rail-prog" aria-hidden="true" />
        </div>
      </nav>
      {children}
    </article>
  );
}

/** Before / after: a native range input under the image pair, so it works with mouse, touch and keyboard. */
export function BeforeAfter() {
  const [v, setV] = useState(50);
  return (
    <div className="ba" data-reveal="" data-cursor="drag" data-cursor-label="Drag" style={{ ["--d" as string]: "100ms" }}>
      <div className="ba-side ba-after">
        <span className="mono">After · new homepage screenshot</span>
        <span className="text-[14px] text-indigo-300 opacity-75">From your external tool</span>
      </div>
      <div className="ba-side ba-before" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
        <span className="mono">Before · old homepage screenshot</span>
        <span className="text-[14px] opacity-75">Same size as the After image</span>
      </div>
      <span className="ba-tag mono left-5 bg-canvas text-deep">Before</span>
      <span className="ba-tag mono right-5 bg-teal text-ink">After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        aria-label="Compare the old and new website"
        aria-valuetext={`${v}% before, ${100 - v}% after`}
      />
      <span className="ba-handle" style={{ left: `${v}%` }} aria-hidden="true">
        <span className="ba-knob">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
            <path d="M7 1L2 6l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
            <path d="M3 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </div>
  );
}

/** Counts a real number up (1.6s, ease-out); [bracketed] placeholders and reduced motion are left as they are. */
function countUp(el: HTMLElement) {
  const txt = el.textContent ?? "";
  const m = txt.match(/-?\d[\d,]*\.?\d*/);
  if (!m || m.index === undefined || txt.includes("[") || prefersReducedMotion()) return;
  const target = parseFloat(m[0].replace(/,/g, ""));
  const dec = (m[0].split(".")[1] || "").length;
  const pre = txt.slice(0, m.index), post = txt.slice(m.index + m[0].length);
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - p, 4);
    el.textContent = pre + (target * e).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + post;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function ResultItem({ r, i }: { r: Result; i: number }) {
  const box = useRef<HTMLDivElement>(null);
  const onIn = useCallback((el: HTMLElement) => {
    const n = el.querySelector<HTMLElement>("[data-count]");
    if (n) countUp(n);
  }, []);
  useInView(box, onIn);
  return (
    <div ref={box} className="rs" data-reveal="" style={{ ["--d" as string]: `${i * 120}ms` }}>
      <span className="rs-bar">
        <i />
      </span>
      <span className={`disp rs-num ${i === 0 ? "text-teal" : "text-canvas"}`} data-count="">
        {r.value}
      </span>
      <span className="text-[17px] leading-[26px] text-canvas">{r.label}</span>
      <span className="mono text-body">Up from {r.before}</span>
    </div>
  );
}

export function Results({ items }: { items: Result[] }) {
  return (
    <div className="rs-row">
      {items.map((r, i) => (
        <ResultItem key={i} r={r} i={i} />
      ))}
    </div>
  );
}

/** Client quote: the words light up as it scrolls through. */
export function Quote({ text, name, role }: { text: string; name: string; role: string }) {
  const fig = useRef<HTMLElement>(null);
  useWordFill(fig, { tail: 0.25, k: 1.25, min: 0.16 });
  const words = `“${text}”`.split(" ");
  return (
    <figure ref={fig} className="cst-quote m-0 mt-[clamp(48px,6vw,96px)] flex max-w-[1080px] flex-col gap-8">
      <blockquote className="m-0">
        <p className="disp text-[clamp(32px,3.8vw,56px)] leading-[1.1] font-medium tracking-[-.025em]">
          {words.map((w, i) => (
            <span key={i}>
              <span className="mw">{w}</span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </p>
      </blockquote>
      <figcaption className="flex items-center gap-4" data-reveal="">
        <span className="ph h-14 w-14 rounded-full border-indigo-800 bg-deep p-0" aria-hidden="true" />
        <span className="flex flex-col gap-1">
          <span className="font-medium">{name}</span>
          <span className="mono text-indigo-300">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
