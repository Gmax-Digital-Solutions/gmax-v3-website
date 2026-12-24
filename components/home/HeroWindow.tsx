"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type KeyboardEvent, type TouchEvent } from "react";
import { HeroScene } from "@/components/home/HeroScene";
import { Btn } from "@/components/site/Btn";
import { Roll } from "@/components/site/Roll";
import { EDITIONS, type BodyPart, type EditionId } from "@/content/hero/editions";
import { routes } from "@/lib/links";
import { numberWord } from "@/lib/number-words";
import { REAL_DEMOS, demoHref, latestDemo } from "@/lib/work";
import "./hero-window.css";

/**
 * Home hero window (spec: seasonal-hero-preview.html, logged in docs/DESIGN-CHANGES.md). Three slides:
 *  1. Season: the edition's photo (slow zoom-out) and its Canvas card, or the hero loop with no card (default edition).
 *     Every edition is in the HTML; the hero's data-edition (set before paint, see content/hero/editions.ts) picks one.
 *  2. Latest work: the newest real demo in its browser frame. Name and screenshot only (Home stays niche-neutral).
 *  3. Update: "<Count> premium websites, and counting." with the newest nine as a 3 × 3 grid.
 * Turns over every 7 s; pauses on hover, keyboard focus inside, and off-screen. Reduced motion: no auto-advance, zoom or sway.
 */

const DURATION = 7000;
const LATEST = latestDemo();
const SHOTS = REAL_DEMOS.filter((d) => d.desktopShot);
/** The grid is 3 × 3: the nine newest real demos, in Work-page order. */
const GRID = [...SHOTS].sort((a, b) => Number(a.n) - Number(b.n)).slice(-9);
const COUNT = numberWord(REAL_DEMOS.length);

type SlideId = "season" | "latest" | "update";
const SLIDES: SlideId[] = LATEST?.desktopShot ? ["season", "latest", "update"] : ["season", "update"];
const LABELS: Record<Exclude<SlideId, "season">, string> = { latest: "Latest work", update: "Update" };

// Show only the active edition's parts ([data-ed]); no data-edition (no JavaScript) falls back to the default.
const EDITION_CSS =
  EDITIONS.map((e) => `[data-edition="${e.id}"] .hwin [data-ed="${e.id}"]`).join(",") +
  `,[data-hero]:not([data-edition]) .hwin [data-ed="default"]{display:revert}`;

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const q = window.matchMedia(REDUCED);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};
const noop = () => () => {};
/** The edition the pre-paint script chose (set on the hero section before hydration, never changed afterwards). */
const readEdition = () => (document.querySelector("[data-hero]")?.getAttribute("data-edition") as EditionId | null) ?? "default";

const body = (parts: BodyPart[]) =>
  parts.map((p, k) =>
    typeof p === "string" ? (
      p
    ) : (
      <span key={k} className="hwin-ph-x">
        {p.placeholder}
      </span>
    ),
  );

export function HeroWindow() {
  const root = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  // Restarts the active dot's 7 s fill (and the timer) on resume, as the spec does.
  const [lap, setLap] = useState(0);
  const reduce = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const edition = useSyncExternalStore(noop, readEdition, () => null);
  const playing = !reduce && !hover && !focused && onScreen;
  const n = SLIDES.length;
  const go = (k: number) => setI(((k % n) + n) % n);

  // Auto-advance while playing.
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setI((k) => (k + 1) % n), DURATION);
    return () => window.clearTimeout(t);
  }, [playing, i, lap, n]);

  // Timers run only while the window is on screen.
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

  const seasonLabel = EDITIONS.find((e) => e.id === edition)?.label ?? "Season";
  const label = (s: SlideId) => (s === "season" ? seasonLabel : LABELS[s]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(i + 1);
    else if (e.key === "ArrowLeft") go(i - 1);
  };
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    touchX.current = null;
  };
  // Keyboard focus pauses; a mouse click on a dot or arrow doesn't (it would stay paused after the pointer leaves).
  const onFocus = (e: FocusEvent) => {
    if ((e.target as HTMLElement).matches(":focus-visible")) setFocused(true);
  };
  const onBlur = (e: FocusEvent) => {
    if (root.current?.contains(e.relatedTarget as Node | null)) return;
    setFocused(false);
    setLap((l) => l + 1);
  };

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="What’s new at GMAX"
      className={`hwin hero-media${playing ? "" : " is-paused"}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setLap((l) => l + 1);
      }}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <style>{EDITION_CSS}</style>
      <div className="hwin-slides" aria-live={playing ? "off" : "polite"}>
        {SLIDES.map((s, k) => (
          <div
            key={s}
            role="group"
            aria-roledescription="slide"
            aria-label={label(s)}
            className={`hwin-slide hwin-${s}${k === i ? " is-on" : ""}`}
            inert={k !== i}
          >
            {s === "season" &&
              EDITIONS.map((e) => (
                <div key={e.id} className="hwin-ed" data-ed={e.id}>
                  <div className="hwin-ph">
                    {e.image ? (
                      <Image src={e.image.src} alt={e.image.alt} fill quality={85} sizes="(max-width: 1440px) 100vw, 1440px" className="object-cover" />
                    ) : (
                      <HeroScene video={edition === e.id} />
                    )}
                  </div>
                  {e.card && (
                    <div className="hwin-card">
                      <div className="mono hwin-kick">{e.card.kicker}</div>
                      <h2>{e.card.title}</h2>
                      <p>{body(e.card.body)}</p>
                      <Btn href={e.card.cta.href} arrow>
                        {e.card.cta.label}
                      </Btn>
                    </div>
                  )}
                </div>
              ))}

            {s === "latest" && LATEST?.desktopShot && (
              <>
                <div className="hwin-txt">
                  <div className="mono hwin-kick">Just added to our Work page</div>
                  <h2>{LATEST.name}</h2>
                  <p>Our newest premium website, live and working. Pick one you like and we’ll make it yours: your brand, your content, your domain.</p>
                  <div className="hwin-row">
                    <Btn href={demoHref(LATEST)} variant="ghost" className="hwin-light">
                      See it on our Work page
                    </Btn>
                    {LATEST.liveUrl && (
                      <a href={LATEST.liveUrl} target="_blank" rel="noopener" data-magnetic="" className="btn btn-ghost">
                        <Roll>Visit the live site ↗</Roll>
                      </a>
                    )}
                  </div>
                </div>
                <div className="hwin-browser">
                  <div className="hwin-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{LATEST.host}</span>
                  </div>
                  <Image src={LATEST.desktopShot} alt={`The ${LATEST.name} website homepage`} width={1440} height={900} sizes="(max-width: 900px) 92vw, 820px" />
                </div>
              </>
            )}

            {s === "update" && (
              <>
                <div className="hwin-txt">
                  <div className="mono hwin-kick">Update</div>
                  <h2>{COUNT} premium websites, and counting.</h2>
                  <p>Real, working sites you can open today. Find one close to your business and we’ll start from there.</p>
                  <Btn href={routes.work} arrow>
                    Browse the work
                  </Btn>
                </div>
                <div className="hwin-grid">
                  {GRID.map((d, g) => (
                    <Link key={d.slug} href={demoHref(d)} aria-label={d.name} style={{ transitionDelay: `${(0.15 + 0.05 * g).toFixed(2)}s` }}>
                      <Image src={d.desktopShot!} alt="" width={1440} height={900} sizes="(max-width: 900px) 30vw, 200px" />
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="hwin-ctl">
        <span className="mono hwin-lb" aria-hidden="true">
          {SLIDES[i] === "season"
            ? EDITIONS.map((e) => (
                <span key={e.id} data-ed={e.id}>
                  {e.label}
                </span>
              ))
            : LABELS[SLIDES[i] as Exclude<SlideId, "season">]}
        </span>
        {SLIDES.map((s, k) => (
          <button
            key={s}
            type="button"
            className={`hwin-dot${k < i ? " is-done" : ""}${k === i ? " is-on" : ""}`}
            aria-label={`Show slide ${k + 1}: ${label(s)}`}
            aria-current={k === i ? "true" : undefined}
            onClick={() => go(k)}
          >
            <span className="hwin-track">
              <span key={k === i ? `${i}-${lap}` : "idle"} className="hwin-fill" />
            </span>
          </button>
        ))}
        <button type="button" className="hwin-arw" aria-label="Previous slide" onClick={() => go(i - 1)}>
          ‹
        </button>
        <button type="button" className="hwin-arw" aria-label="Next slide" onClick={() => go(i + 1)}>
          ›
        </button>
      </div>
    </div>
  );
}
