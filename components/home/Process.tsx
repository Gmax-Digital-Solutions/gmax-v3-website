"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Step = { title: string; body: string; image?: { src: string; alt: string } };

const STEPS: Step[] = [
  { title: "Diagnose", body: "We research your business, your target customer and how we can best serve you to meet your goals.", image: { src: "/images/photos/process-01-diagnose.jpg", alt: "Step 1 of 4, Diagnose: hands writing ideas on sticky notes" } },
  { title: "Build", body: "We design and build high-converting websites that work as your online store and revenue engine.", image: { src: "/images/photos/process-02-build.jpg", alt: "Step 2 of 4, Build: hands coding a website on a laptop" } },
  { title: "Market", body: "We create marketing strategies across email, ads and retention, with one goal: high-quality leads.", image: { src: "/images/photos/process-03-market.jpg", alt: "Step 3 of 4, Market: working on a campaign from a laptop" } },
  { title: "Analytics & iteration", body: "We gather data from every campaign and use it to improve the next one, so results keep getting better.", image: { src: "/images/photos/process-04-iterate.jpg", alt: "Step 4 of 4, Analytics and iteration: pointing at a rising results chart" } },
];

/** The images are drawn up to about 925px wide. Desktop gets 1200px or more, high-density screens about 2x. */
const SIZES = "(min-width: 1024px) and (min-resolution: 1.5dppx) 60vw, (min-width: 1024px) 1200px, 92vw";

const card = (k: number, st: number): CSSProperties =>
  k > st
    ? { transform: "translateY(160px) rotateX(-16deg) scale(.96)", opacity: 0, pointerEvents: "none" }
    : k === st
      ? { transform: "none", opacity: 1 }
      : { transform: `translateY(-${(st - k) * 20}px) scale(${1 - (st - k) * 0.05})`, opacity: st - k === 1 ? 0.35 : 0 };

/** Pinned process: the panel holds the screen while four cards reveal one per scroll step. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let queued = false;
    const update = () => {
      queued = false;
      const r = el.getBoundingClientRect();
      const panel = Math.min(window.innerHeight, 900);
      const prog = Math.min(1, Math.max(0, -r.top / (r.height - panel)));
      setStep(Math.min(3, Math.floor(prog * 4)));
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={root} id="process" className="relative h-[calc(min(100vh,900px)+2100px)]">
      <div className="proc-panel sticky top-0 box-border flex h-[min(100vh,900px)] flex-wrap items-center gap-[clamp(32px,6vw,96px)] overflow-hidden px-gutter py-[clamp(40px,6vw,96px)]">
        <div className="proc-copy flex max-w-[400px] flex-[1_1_320px] flex-col gap-8">
          <span className="mono text-teal" data-reveal="">
            Our process
          </span>
          <h2 className="disp text-[clamp(36px,3.9vw,56px)] leading-none font-semibold tracking-[-.03em]" data-reveal="" style={{ ["--d" as string]: "100ms" }}>
            Four steps. One revenue engine.
          </h2>
          <ol className="proc-steps m-0 flex list-none flex-col gap-4 p-0">
            {STEPS.map((s, k) => (
              <li key={s.title} className="flex items-center gap-4 transition-opacity duration-500" style={{ opacity: k === step ? 1 : 0.45 }} aria-current={k === step ? "step" : undefined}>
                <span
                  className="h-0.5 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                  style={k === step ? { width: 48, background: "#2ED8C3" } : { width: 24, background: "#25276E" }}
                />
                <span>
                  0{k + 1}  {s.title}
                </span>
              </li>
            ))}
          </ol>
          <span className="mono text-indigo-300 opacity-70" aria-hidden="true">
            0{step + 1} / 04 · Keep scrolling
          </span>
        </div>
        <div data-cursor="view" className="proc-cards relative min-w-0 flex-[999_1_560px] perspective-[1400px]">
          {STEPS.map((s, k) => (
            <article key={s.title} className="pcard relative origin-top" style={card(k, step)} aria-hidden={k !== step}>
              <div className="pcard-media">
                {s.image ? (
                  <Image className="pcard-img" src={s.image.src} alt={s.image.alt} fill quality={90} sizes={SIZES} />
                ) : (
                  <div className="pcard-ph">
                    <span className="mono text-indigo-300">Illustration 0{k + 1} · 2400 × 1870, shown in full.</span>
                  </div>
                )}
              </div>
              <div className="pcard-text">
                <span className="mono text-teal">0{k + 1} / 04</span>
                <h3 className="disp">{s.title}</h3>
                <p className="text-indigo-300">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
