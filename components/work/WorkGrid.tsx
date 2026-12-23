"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { Btn } from "@/components/site/Btn";
import { routes } from "@/lib/links";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { FILTERS, demoBestFor, demoHref, demoName, demosFor, filterIndex } from "@/lib/work";

/** Niche filters with no listed demos yet: each gets an empty state. */
const EMPTY = FILTERS.filter((f) => f.niche && demosFor(f).length === 0);

/**
 * Hero (passed in, server-rendered) + filter pills, then the demo grid. They share the active filter.
 * The filter lives in the URL as ?niche=<slug> (no reload), so a niche can be linked to directly.
 */
export function WorkCatalog({ hero }: { hero: ReactNode }) {
  // ?niche= from the address. The page is pre-rendered with "All" (server snapshot null); the first client render
  // after hydration picks up the deep link. A click then takes over (`picked`), so the address is only read on load.
  const urlNiche = useSyncExternalStore(noSubscribe, readNiche, () => null);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? filterIndex(urlNiche);

  // An unknown ?niche= value falls back to All (filterIndex gives 0): drop it from the address too.
  useEffect(() => {
    if (picked === null && urlNiche !== null && filterIndex(urlNiche) === 0) writeNiche(undefined);
  }, [picked, urlNiche]);

  const pick = (i: number) => {
    setPicked(i);
    writeNiche(FILTERS[i].slug);
  };

  return (
    <>
      <section className="flex flex-col gap-[clamp(56px,7vw,104px)] px-gutter pt-6 pb-18">
        {hero}
        <WorkFilter active={active} onPick={pick} />
      </section>
      <section className="px-gutter pb-section" aria-label="Demo websites">
        {/* Until a click, a change can only be the jump to a deep-linked niche on load: that swap skips the fade. */}
        <DemoGrid active={active} instant={picked === null} />
      </section>
    </>
  );
}

const noSubscribe = () => () => {};
const readNiche = () => new URLSearchParams(window.location.search).get("niche");

/** Puts ?niche=<slug> in the address (or removes it for All) without a reload or a new history entry. */
function writeNiche(slug: string | undefined) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set("niche", slug);
  else url.searchParams.delete("niche");
  window.history.replaceState(window.history.state, "", url);
}

/** Filter pills with a sliding highlight. */
function WorkFilter({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; top: number; width: number } | null>(null);

  // Place the pill under the active button (again on resize, and once fonts have settled).
  useLayoutEffect(() => {
    const place = () => {
      const b = box.current?.querySelectorAll("button")[active];
      if (b) setPill({ left: b.offsetLeft, top: b.offsetTop, width: b.offsetWidth });
    };
    place();
    const t = setTimeout(place, 600);
    window.addEventListener("resize", place);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", place);
    };
  }, [active]);

  // When the row scrolls sideways (narrow screens), bring the active filter into view, e.g. a deep link to the last niche.
  // Only when the active filter changes (not on mount, resize or the timer above), so it can't undo the visitor's own swipe.
  const shownActive = useRef(active);
  useEffect(() => {
    if (shownActive.current === active) return;
    shownActive.current = active;
    const el = box.current;
    const b = el?.querySelectorAll("button")[active];
    if (!el || !b || el.scrollWidth <= el.clientWidth) return;
    const left = b.offsetLeft - 6;
    const right = b.offsetLeft + b.offsetWidth + 6 - el.clientWidth;
    if (el.scrollLeft > left) el.scrollLeft = left;
    else if (el.scrollLeft < right) el.scrollLeft = right;
  }, [active]);

  return (
    <div ref={box} className="flt" role="group" aria-label="Filter websites" data-load="" style={{ ["--d" as string]: "950ms" }}>
      <span className="flt-pill" aria-hidden="true" style={pill ?? { left: 6, width: 0 }} />
      {FILTERS.map((f, i) => (
        <button key={f.label} type="button" className="mono" aria-pressed={i === active} onClick={() => onPick(i)}>
          {f.label} <sup>{demosFor(f).length}</sup>
        </button>
      ))}
    </div>
  );
}

/** Demo website cards. A filter change fades the cards out, swaps the list, then the new ones rise in. */
function DemoGrid({ active, instant }: { active: number; instant: boolean }) {
  const grid = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(active);
  const tilted = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (active === shown) return;
    const el = grid.current;
    const reduce = prefersReducedMotion() || instant;
    // "out" is toggled on the DOM, not through className, so React never wipes the reveal's "is-in" class.
    if (!reduce) el?.classList.add("out");
    const t = setTimeout(() => setShown(active), reduce ? 0 : 260);
    return () => clearTimeout(t);
  }, [active, shown, instant]);

  // A ?niche= deep link was shown before hydration by a temporary style (NICHE_PRE_PAINT_SCRIPT). Remove it once React
  // shows the same filter (same commit, before paint, so nothing moves), or as soon as the visitor picks a filter.
  useLayoutEffect(() => {
    const pre = document.getElementById("wk-pre");
    if (pre && (!instant || FILTERS[shown].slug === new URLSearchParams(window.location.search).get("niche"))) pre.remove();
  }, [shown, instant]);

  // After a swap the new cards are in the DOM while the grid is still "out" (hidden). Flush that style,
  // then drop "out" so they transition in, staggered by --i.
  useLayoutEffect(() => {
    const el = grid.current;
    if (!el?.classList.contains("out")) return;
    // A filter was used, so the grid is on screen: make sure it counts as revealed even if a re-render dropped "is-in".
    el.classList.add("is-in");
    void el.offsetWidth;
    el.classList.remove("out");
  }, [shown]);

  // Gentle 3D tilt on the browser frame under the pointer (mouse only).
  const tilt = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !hasFinePointer() || prefersReducedMotion()) return;
    const f = (e.target as Element).closest<HTMLElement>(".wk-frame");
    if (tilted.current && tilted.current !== f) untilt();
    tilted.current = f;
    if (!f) return;
    const r = f.getBoundingClientRect();
    f.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 6).toFixed(2)}deg`);
    f.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height - 0.5) * -5).toFixed(2)}deg`);
  };
  const untilt = () => {
    tilted.current?.style.removeProperty("--rx");
    tilted.current?.style.removeProperty("--ry");
    tilted.current = null;
  };

  const filter = FILTERS[shown];
  const list = demosFor(filter);

  return (
    <>
      <p className="sr-only" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "website" : "websites"}
      </p>
      <div ref={grid} className="wk-grid" data-reveal="" onPointerMove={tilt} onPointerLeave={untilt}>
        {/* Empty niche: an invitation in place of cards (it fades like a card). Never fake cards. One is rendered per empty
            niche and only the active one is shown, so a ?niche= deep link can show it before hydration (NICHE_PRE_PAINT_SCRIPT). */}
        {EMPTY.map((f) => (
          <div key={f.slug} className="wk wk-none" data-empty={f.slug} hidden={f !== filter} style={{ ["--i" as string]: 0 }}>
            <p className="disp wk-name text-canvas">No {f.one ?? f.label.toLowerCase()} demo yet.</p>
            <p className="m-0 text-[18px] leading-7 text-indigo-300">
              <Link href={routes.contact} className="text-teal underline underline-offset-4 hover:text-canvas">
                We can build yours first.
              </Link>
            </p>
          </div>
        ))}
        {list.map((d, i) => (
          <article key={d.slug} className="wk" data-niche={d.niche} style={{ ["--i" as string]: i }}>
            <Link className="wk-frame" href={demoHref(d)} data-cursor="view" data-cursor-label="Preview" aria-label={`Preview ${d.name ?? `demo website ${d.n}`}`}>
              <span className="wk-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="wk-url">{d.host ?? `[demo-${d.n} web address]`}</span>
              </span>
              <span className="wk-view">
                <span className="mono wk-badge">
                  <span className="live-dot" />
                  Available
                </span>
                {d.concept && <span className="mono wk-concept">Concept demo · fictional firm</span>}
                {d.screenshot ? (
                  <span className="wk-shot wk-shot-img" aria-hidden="true">
                    <Image
                      src={d.screenshot}
                      alt=""
                      width={1440}
                      height={8000}
                      quality={85}
                      sizes="(max-width: 1100px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </span>
                ) : (
                  <span className="wk-shot" aria-hidden="true">
                    <b style={{ height: 28, width: "60%" }} />
                    <b style={{ height: "34%" }} />
                    <span className="grid grid-cols-3 gap-3.5">
                      <b style={{ height: 120 }} />
                      <b style={{ height: 120 }} />
                      <b style={{ height: 120 }} />
                    </span>
                    <b style={{ height: "22%" }} />
                    <b style={{ height: 16, width: "70%" }} />
                    <b style={{ height: 16, width: "55%" }} />
                    <b style={{ height: "18%" }} />
                    <b style={{ height: 60 }} />
                  </span>
                )}
                {!d.screenshot && (
                  <span className="wk-label">
                    <span className="mono">Full-page screenshot · demo {d.n}</span>
                    <span className="text-[12px] opacity-75">Tall, about 1440 × 4000 · scrolls on hover</span>
                  </span>
                )}
              </span>
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="disp wk-name">
                <Link href={demoHref(d)}>{demoName(d)}</Link>
              </h2>
              <span className="mono wk-price">{d.offer?.title ?? "From [YOUR PRICE]"}</span>
            </div>
            <span className="mono text-indigo-300">{d.type} · {demoBestFor(d)}</span>
            <div className="flex flex-wrap gap-3">
              <Btn href={routes.contact}>Make it yours</Btn>
              <Btn href={demoHref(d)} variant="ghost">
                View website
              </Btn>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
