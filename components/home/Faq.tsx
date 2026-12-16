"use client";

import { useEffect, useRef } from "react";
import { Logo } from "@/components/site/Logo";
import { prefersReducedMotion } from "@/lib/motion";
import { scrollLoop } from "@/lib/scroll";

const QA = [
  { q: "How long does a new website take?", a: "Between 5 and 12 weeks from our first call, depending on the package you choose. We agree a launch date at the start, and you review and approve the design before we build." },
  { q: "What does the guarantee cover?", a: "Before we start, we study your business and agree one target with you: the number of qualified leads, booked appointments or sales you should get in your first 90 days after launch. It’s written into your proposal. If we miss it, you stop paying our monthly fee and we keep working until we hit it." },
  { q: "How do I pay?", a: "A one-time setup fee, then a monthly retainer that covers marketing, improvements and reporting. [Your pricing details.]" },
  { q: "Do I own my website?", a: "Yes. Your domain, your content and your leads belong to you." },
  { q: "Can you work with the website I already have?", a: "Yes. Depending on what we find when we diagnose it, we either improve the site you have or rebuild it." },
  { q: "How do you use AI?", a: "We use AI tools to research, design and build faster, and to follow up with leads quickly. People make every decision that matters." },
];

const mix = (a: number[], b: number[], t: number) => a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(",");

/** FAQ (Cuberto-style): each card darkens and opens as it scrolls up the viewport. Answers are always in the DOM. */
export function Faq() {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-faq]")).map((c) => ({
      c,
      acc: c.querySelector<HTMLElement>("[data-faq-acc]")!,
      body: c.querySelector<HTMLElement>("[data-faq-body]")!,
      num: c.querySelector<HTMLElement>("[data-faq-num]")!,
      g: c.querySelector<HTMLElement>("[data-faq-g]")!,
      cur: -1,
      tgt: 0,
    }));
    const paint = (f: (typeof cards)[number]) => {
      const t = f.cur;
      f.c.style.background = `rgb(${mix([240, 241, 250], [9, 10, 19], t)})`;
      f.c.style.color = t < 0.5 ? "#12131D" : "#F8F9FF";
      f.acc.style.gridTemplateRows = `${Math.max(0.0001, t).toFixed(4)}fr`;
      f.body.style.opacity = Math.min(1, Math.max(0, (t - 0.35) / 0.65)).toFixed(3);
      f.num.style.opacity = (0.25 + 0.35 * t).toFixed(3);
      f.num.style.color = t > 0.6 ? "#2ED8C3" : "";
      f.g.style.opacity = (Math.max(0, (t - 0.55) / 0.45) * 0.85).toFixed(3); // printed only once the card is mostly dark
    };
    /**
     * Printed G: held still in the viewport (vertically centred). Above 900px it bleeds 16% off the cards'
     * right edge, beside the answers; at 900px and below it is centred on the card.
     */
    const narrow = window.matchMedia("(max-width: 900px)");
    const placeG = (f: (typeof cards)[number], gs: number, vh: number, r: DOMRect) => {
      const x = narrow.matches ? (r.width - gs) / 2 : r.width - 0.84 * gs;
      f.g.style.transform = `translate3d(${x.toFixed(1)}px,${((vh - gs) / 2 - r.top).toFixed(1)}px,0)`;
    };
    if (prefersReducedMotion()) {
      cards.forEach((f) => {
        f.cur = 1;
        paint(f);
      });
      return;
    }
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        const gs = cards[0]?.g.offsetHeight ?? 0;
        cards.forEach((f) => {
          const r = f.c.getBoundingClientRect();
          f.tgt = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.45)));
          placeG(f, gs, vh, r);
        });
      },
      () => {
        let moving = false;
        cards.forEach((f) => {
          const n = f.cur < 0 ? f.tgt : f.cur + (f.tgt - f.cur) * 0.12;
          if (Math.abs(n - f.cur) > 0.0005) {
            f.cur = Math.abs(f.tgt - n) < 0.0005 ? f.tgt : n;
            paint(f);
            moving = true;
          }
        });
        // Opening cards push the ones below down, so keep the G in place while they move (as the preview does each tick).
        if (moving) {
          const vh = window.innerHeight;
          const gs = cards[0]?.g.offsetHeight ?? 0;
          const rects = cards.map((f) => f.c.getBoundingClientRect());
          cards.forEach((f, i) => placeG(f, gs, vh, rects[i]));
        }
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <div ref={list} className="flex flex-col gap-4">
      {QA.map((x, k) => (
        <article key={x.q} data-faq="" className="relative isolate overflow-hidden rounded-[32px] bg-fill p-[clamp(28px,4vw,56px)] text-deep transition-colors duration-300">
          <div data-faq-g="" className="faq-g" aria-hidden="true">
            <Logo variant="icon" crop={false} />
          </div>
          <div className="relative z-[1] flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="disp min-w-0 flex-[1_1_420px] text-[clamp(28px,3vw,42px)] leading-[1.1] font-medium tracking-[-.02em]">{x.q}</h3>
            <span data-faq-num="" className="disp text-[clamp(22px,2vw,28px)] font-medium opacity-25" aria-hidden="true">
              0{k + 1}
            </span>
          </div>
          <div data-faq-acc="" className="faq-acc relative z-[1]">
            <div data-faq-body="" className="faq-body">
              <p className="m-0 max-w-[640px] pt-7 text-[20px] leading-[30px] text-indigo-300">{x.a}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
