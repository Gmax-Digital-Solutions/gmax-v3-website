"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type TouchEvent } from "react";
import { Roll } from "@/components/site/Roll";
import { GMark, InfoIcon, PlayIcon } from "@/components/work/StreamIcons";
import { LISTED, billboardSites, demoHref, nicheLabel } from "@/lib/work";

/**
 * /work billboard (spec: work-page-preview.html, logged in docs/DESIGN-CHANGES.md): the three newest websites, one at a
 * time, over their own desktop shot. Turns over every 8 s; pauses on hover, keyboard focus inside and off-screen.
 * Arrow keys (while hovered or focused) and swipe change it. Reduced motion: no auto-advance and no zoom; pips still work.
 */

const DURATION = 8000;
const SITES = billboardSites();
const TOTAL = String(LISTED.length).padStart(2, "0");

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const q = window.matchMedia(REDUCED);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};

export function WorkBillboard() {
  const root = useRef<HTMLElement>(null);
  const hoverRef = useRef(false);
  const touchX = useRef<number | null>(null);
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  // Restarts the active pip's 8 s fill (and the timer) on resume, as the spec does.
  const [lap, setLap] = useState(0);
  const reduce = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const playing = !reduce && !hover && !focused && onScreen;
  const n = SITES.length;

  useEffect(() => {
    if (!playing || n < 2) return;
    const t = window.setTimeout(() => setI((k) => (k + 1) % n), DURATION);
    return () => window.clearTimeout(t);
  }, [playing, i, lap, n]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setOnScreen(e.isIntersecting);
      if (e.isIntersecting) setLap((l) => l + 1);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Left/right arrows change the site while the pointer is over the billboard or focus is inside it (as in the spec).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      if (!hoverRef.current && !root.current?.contains(document.activeElement)) return;
      const step = e.key === "ArrowRight" ? 1 : -1;
      setI((k) => (((k + step) % n) + n) % n);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [n]);

  if (n === 0) return null;
  const go = (k: number) => setI(((k % n) + n) % n);

  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    touchX.current = null;
  };
  // Keyboard focus pauses; a mouse click on a pip doesn't (it would stay paused after the pointer leaves).
  const onFocus = (e: FocusEvent) => {
    if ((e.target as HTMLElement).matches(":focus-visible")) setFocused(true);
  };
  const onBlur = (e: FocusEvent) => {
    if (root.current?.contains(e.relatedTarget as Node | null)) return;
    setFocused(false);
    setLap((l) => l + 1);
  };

  return (
    <section
      ref={root}
      className={`ws-bb${playing ? "" : " is-paused"}`}
      aria-roledescription="carousel"
      aria-label="Featured at GMAX"
      onMouseEnter={() => {
        hoverRef.current = true;
        setHover(true);
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
        setHover(false);
        setLap((l) => l + 1);
      }}
      onFocus={onFocus}
      onBlur={onBlur}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="ws-slides" aria-live={playing ? "off" : "polite"}>
        {SITES.map((d, k) => (
          <article
            key={d.slug}
            className={`ws-feat${k === i ? " is-on" : ""}`}
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}: ${d.name}`}
            inert={k !== i}
          >
            <div className="ws-art">
              <Image
                src={d.desktopShot!}
                alt={`The ${d.name} homepage`}
                fill
                priority={k === 0}
                quality={85}
                sizes="(max-width: 900px) 100vw, 80vw"
              />
            </div>
            <div className="ws-shade" />
            <div className="ws-copy">
              <div className="mono ws-tag">
                <GMark />
                GMAX premium website · {nicheLabel(d)}
              </div>
              <h2 className={`ws-title${(d.name?.length ?? 0) > 16 ? " is-long" : ""}`}>{d.name}</h2>
              <div className="ws-meta">
                <span className="ws-new ws-new-txt" data-for={d.slug}>
                  New
                </span>
                <span>Live now</span>
                <span>Ready to make yours</span>
                {d.concept && <span className="mono ws-box">Sample brand</span>}
                <span>
                  {d.n} of {TOTAL}
                </span>
              </div>
              {d.oneLine && <p className="ws-desc">{d.oneLine}</p>}
              <div className="ws-acts">
                <a href={d.liveUrl} target="_blank" rel="noopener" data-magnetic="" className="btn ws-btn ws-btn-w">
                  <PlayIcon />
                  <Roll>Visit the live site</Roll>
                </a>
                <Link href={demoHref(d)} data-magnetic="" className="btn ws-btn ws-btn-g">
                  <InfoIcon />
                  <Roll>More info</Roll>
                </Link>
              </div>
            </div>
            {d.host && <div className="mono ws-host">{d.host}</div>}
          </article>
        ))}
      </div>
      {n > 1 && (
        <div className="ws-pips" role="group" aria-label="Choose a website">
          {SITES.map((d, k) => (
            <button
              key={`${k}-${k === i ? lap : 0}`}
              type="button"
              className={`ws-pip${k === i ? " is-on" : k < i ? " is-done" : ""}`}
              aria-label={`Show ${d.name}`}
              aria-current={k === i ? "true" : undefined}
              onClick={() => go(k)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
