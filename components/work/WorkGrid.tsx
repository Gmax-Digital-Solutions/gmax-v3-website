"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { Btn } from "@/components/site/Btn";
import { routes } from "@/lib/links";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { LISTED, VISIBLE_FILTERS as FILTERS, demoBestFor, demoHref, demoName } from "@/lib/work";

const count = (type?: string) => (type ? LISTED.filter((d) => d.type === type).length : LISTED.length);

/** Hero (passed in, server-rendered) + filter pills, then the demo grid. They share the active filter. */
export function WorkCatalog({ hero }: { hero: ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <section className="flex flex-col gap-[clamp(56px,7vw,104px)] px-gutter pt-6 pb-18">
        {hero}
        <WorkFilter active={active} onPick={setActive} />
      </section>
      <section className="px-gutter pb-section" aria-label="Demo websites">
        <DemoGrid active={active} />
      </section>
    </>
  );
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

  return (
    <div ref={box} className="flt" role="group" aria-label="Filter websites" data-load="" style={{ ["--d" as string]: "950ms" }}>
      <span className="flt-pill" aria-hidden="true" style={pill ?? { left: 6, width: 0 }} />
      {FILTERS.map((f, i) => (
        <button key={f.label} type="button" className="mono" aria-pressed={i === active} onClick={() => onPick(i)}>
          {f.label} <sup>{count(f.type)}</sup>
        </button>
      ))}
    </div>
  );
}

/** Demo website cards. A filter change fades the cards out, swaps the list, then the new ones rise in. */
function DemoGrid({ active }: { active: number }) {
  const grid = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(active);
  const tilted = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (active === shown) return;
    const el = grid.current;
    const reduce = prefersReducedMotion();
    // "out" is toggled on the DOM, not through className, so React never wipes the reveal's "is-in" class.
    if (!reduce) el?.classList.add("out");
    const t = setTimeout(() => setShown(active), reduce ? 0 : 260);
    return () => clearTimeout(t);
  }, [active, shown]);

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

  const type = FILTERS[shown].type;
  const list = LISTED.filter((d) => !type || d.type === type);

  return (
    <>
      <p className="sr-only" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "website" : "websites"}
      </p>
      <div ref={grid} className="wk-grid" data-reveal="" onPointerMove={tilt} onPointerLeave={untilt}>
        {list.map((d, i) => (
          <article key={d.slug} className="wk" style={{ ["--i" as string]: i }}>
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
