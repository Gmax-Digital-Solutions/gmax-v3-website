"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent as RMouseEvent, type ReactNode } from "react";
import { Arrow } from "@/components/site/Arrow";
import { routes } from "@/lib/links";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";
import { tick } from "@/lib/sound";
import { useWordFill } from "@/components/site/useWordFill";

/** Hero media: scales 0.92 → 1 as it scrolls into view (its placeholder opens out on load via .hero-clip). */
export function AboutHeroMedia({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let t = 0.92, c = 0.92;
    el.style.transform = `scale(${c})`;
    const loop = scrollLoop(
      el,
      () => {
        const vh = window.innerHeight;
        const r = el.getBoundingClientRect();
        t = 0.92 + 0.08 * Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.8)));
      },
      () => {
        let moving;
        [c, moving] = approach(c, t, 0.08);
        el.style.transform = `scale(${c.toFixed(4)})`;
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <div ref={ref} className="origin-top will-change-transform">
      {children}
    </div>
  );
}

const MISSION = "Every business we work with should earn more through its website than through its physical location.";
const PROMISE = "If we don’t deliver, we keep working for free until we do.";

/** "Our mission": the words light up one by one as the section scrolls through. */
export function Mission({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useWordFill(root, { tail: 0.15, k: 1.2, min: 0.16 });

  const words = [...MISSION.split(" ").map((w) => ({ w, t: false })), ...PROMISE.split(" ").map((w) => ({ w, t: true }))];

  return (
    <section ref={root} className="ab-mission relative flex flex-col gap-10 overflow-hidden px-gutter py-[clamp(112px,12vw,176px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-30%] right-[-12%] aspect-square w-[62%] rounded-full"
        style={{ background: "radial-gradient(circle,rgba(88,93,225,.22) 0%,rgba(88,93,225,0) 65%)" }}
      />
      <span className="mono text-teal" data-reveal="">
        Our mission
      </span>
      <p className="disp relative m-0 max-w-[1200px] text-[clamp(36px,4.8vw,72px)] leading-[1.04] font-semibold tracking-[-.035em]">
        {words.map(({ w, t }, i) => (
          <span key={i}>
            <span className={t ? "mw mw-t" : "mw"}>{w}</span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </p>
      {children}
    </section>
  );
}

/* "Who we help" is the only place on the site where industry language is allowed. */
const NICHES: { short: string; title: string; tags: string; blurb: string; shot: string; image?: { src: string; alt: string }; bg: string }[] = [
  {
    short: "Real estate",
    title: "Luxury Real Estate & New Developments",
    tags: "Luxury · Commercial · Business brokers",
    blurb: "Striking agent websites and property microsites with listing videos and lead funnels that win listings and fill showings.",
    shot: "Image · Florida waterfront home at dusk, interior lights on",
    image: { src: "/images/photos/niche-real-estate.jpg", alt: "Large stone house with its lights on at dusk" },
    bg: "radial-gradient(90% 70% at 70% 20%,rgba(88,93,225,.55) 0%,rgba(37,39,110,.5) 40%,#12131D 80%)",
  },
  {
    short: "Med spas",
    title: "Med Spas & Aesthetic Clinics",
    tags: "Booking funnels · AI follow-up",
    blurb:
      "Premium, booking-focused websites with treatment pages, consultation funnels and instant AI follow-up, so every enquiry becomes a booked visit.",
    shot: "Image · Calm treatment room in soft daylight",
    image: { src: "/images/photos/niche-med-spa.jpg", alt: "Softly lit spa treatment room with massage tables and pendant lights" },
    bg: "radial-gradient(90% 70% at 30% 25%,rgba(46,216,195,.42) 0%,rgba(0,132,121,.35) 38%,#12131D 82%)",
  },
  {
    short: "Custom builders",
    title: "Custom Home Builders & High-End Remodelers",
    tags: "Portfolio sites · Project enquiries",
    blurb: "Portfolio-led websites that show your craftsmanship, attract serious homeowners, and turn project enquiries into signed builds.",
    shot: "Image · Finished custom kitchen, or a build at golden hour",
    image: { src: "/images/photos/niche-builders.jpg", alt: "Aerial view of a custom home's timber frame under construction" },
    bg: "radial-gradient(90% 70% at 60% 30%,rgba(176,190,255,.38) 0%,rgba(71,72,197,.38) 40%,#12131D 82%)",
  },
  {
    short: "Home services",
    title: "High-Ticket Home Services",
    tags: "Roofing · HVAC · Solar · Pools",
    blurb: "Fast, conversion-built websites and lead campaigns that keep your calendar full of qualified jobs.",
    shot: "Image · Crew on a roof, or a finished pool at sunset",
    image: { src: "/images/photos/niche-home-services-pool.jpg", alt: "Modern home with a lit pool and covered patio at dusk" },
    bg: "radial-gradient(90% 70% at 40% 20%,rgba(46,216,195,.3) 0%,rgba(88,93,225,.4) 45%,#12131D 85%)",
  },
];

/**
 * Industry panels: the active one widens and shows its story. While the row is on screen a progress bar fills
 * (6.5s) and moves on to the next panel; hover or focus pauses it. Below 900px the panels stack, all open.
 */
export function Niches() {
  const nz = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = nz.current;
    if (!el) return;
    // "live" is toggled on the DOM, not through className, so React never wipes the reveal's "is-in" class.
    const io = new IntersectionObserver((es) => es.forEach((e) => el.classList.toggle("live", e.isIntersecting)), { threshold: 0.35 });
    io.observe(el);
    const end = (e: AnimationEvent) => {
      if (e.animationName === "nzfill") setActive((a) => (a + 1) % NICHES.length);
    };
    el.addEventListener("animationend", end);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const leave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    if (!prefersReducedMotion() && hasFinePointer()) {
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    }
    return () => {
      io.disconnect();
      el.removeEventListener("animationend", end);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // mousemove (not mouseenter) so panels resizing under a still pointer can't trigger a loop.
  const hover = (i: number) => (e: RMouseEvent) => {
    if (!e.movementX && !e.movementY) return;
    setActive(i);
  };

  return (
    <>
      <div ref={nz} className="nz" role="list" aria-label="Industries we serve" data-reveal="" style={{ ["--d" as string]: "150ms" }}>
        {NICHES.map((n, i) => {
          const on = i === active;
          return (
            <article
              key={n.short}
              role="listitem"
              tabIndex={0}
              className={`nz-p ${on ? "on" : ""}`}
              aria-label={n.title}
              data-cursor={on ? "none" : "view"}
              data-cursor-label="Explore"
              onMouseMove={hover(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <div className="nz-img" style={{ background: n.bg }}>
                {n.image ? (
                  <Image src={n.image.src} alt={n.image.alt} fill quality={90} sizes="(max-width: 900px) 100vw, 85vw" className="object-cover" />
                ) : (
                  <div className="nz-frame">
                    <span className="mono">{n.shot}</span>
                  </div>
                )}
              </div>
              <div className="nz-scrim" />
              <div className="nz-top">
                <span className="mono nz-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="nz-bar">
                  <i />
                </span>
              </div>
              <span className="nz-v" aria-hidden="true">
                {n.short}
              </span>
              <div className="nz-body">
                <span className="mono nz-tag">{n.tags}</span>
                <h3 className="disp nz-title">{n.title}</h3>
                <p className="nz-blurb">{n.blurb}</p>
                <Link className="nz-link" href={routes.contact} onMouseEnter={tick}>
                  Talk to us about your business <Arrow />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <div className="nz-tabs" role="group" aria-label="Choose an industry">
        {NICHES.map((n, i) => (
          <button key={n.short} type="button" className={`nz-tab ${i === active ? "on" : ""}`} aria-pressed={i === active} onClick={() => setActive(i)}>
            <span className="mono" style={{ color: "inherit" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {n.short}
          </button>
        ))}
      </div>
    </>
  );
}
