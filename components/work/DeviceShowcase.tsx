"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { FILTERS, LISTED, demoHref, type Demo } from "@/lib/work";
import "./device-showcase.css";

type Slide = Demo & { name: string; desktopShot: string; mobileShot: string };

/** Every listed demo with both shots. New demos join automatically. */
const SLIDES = LISTED.filter((d): d is Slide => Boolean(d.name && d.desktopShot && d.mobileShot));
const nicheLabel = (d: Demo) => FILTERS.find((f) => f.niche === d.niche)?.label ?? "";

const DELAY = 5000;

// Frame styles, unchanged from the static scene.
const DESKTOP: CSSProperties = {
  left: "12%",
  top: "14%",
  width: "56%",
  aspectRatio: "16/10",
  borderRadius: 18,
  overflow: "hidden",
  background: "rgba(18,19,29,.88)",
  boxShadow: "0 40px 100px rgba(0,0,0,.5)",
};
const PHONE: CSSProperties = {
  right: "12%",
  bottom: "10%",
  width: "18%",
  aspectRatio: "9/19",
  borderRadius: 26,
  overflow: "hidden",
  background: "rgba(18,19,29,.92)",
  border: "1px solid rgba(176,190,255,.25)",
  boxShadow: "0 40px 100px rgba(0,0,0,.55)",
};

/**
 * Desktop + phone frames of the /work depth scene, cycling through every listed demo (crossfade, 5s each).
 * The frames and caption are .im-layer elements for ImDepth's parallax, inside a display:contents carousel region.
 * Autoplay pauses on hover or focus, off screen and in a hidden tab, and never runs with reduced motion.
 */
export function DeviceShowcase() {
  const count = SLIDES.length;
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const region = useRef<HTMLDivElement>(null);

  const show = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };

  // The region has no box (display:contents), so watch the stage around it.
  useEffect(() => {
    const stage = region.current?.closest(".im-stage");
    if (count < 2 || !stage) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(stage);
    const vis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, [count]);

  const playing = count > 1 && inView && tabVisible && !hovered && !focused;
  useEffect(() => {
    if (!playing || prefersReducedMotion()) return;
    const t = window.setTimeout(() => {
      setPrev(active);
      setActive((active + 1) % count);
    }, DELAY);
    return () => window.clearTimeout(t);
  }, [playing, active, count]);

  if (count === 0) return null;
  const demo = SLIDES[active];
  const next = (active + 1) % count;
  // Mounted: the active slide, the one fading out, and the next one (so its images are loaded before it shows).
  const mounted = SLIDES.map((d, i) => ({ d, i })).filter(({ i }) => i === active || i === prev || i === next);

  const slides = (device: "desktop" | "mobile") =>
    mounted.map(({ d, i }) => (
      <div key={d.slug} className={`ds-slide${i === active ? " is-on" : ""}`}>
        <Image
          src={device === "desktop" ? d.desktopShot : d.mobileShot}
          alt={i === active ? `${d.name} website ${device === "desktop" ? "on desktop" : "on a phone"}` : ""}
          fill
          quality={85}
          sizes={device === "desktop" ? "(max-width: 600px) 72vw, 56vw" : "(max-width: 600px) 30vw, 18vw"}
          className="object-cover object-top"
        />
      </div>
    ));

  return (
    <div
      ref={region}
      className="ds"
      role="region"
      aria-roledescription="carousel"
      aria-label="Website previews"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocused(false)}
    >
      <div className="im-layer" data-d="0.55" style={DESKTOP}>
        {slides("desktop")}
      </div>
      <div className="im-layer" data-d="1" style={PHONE}>
        {slides("mobile")}
      </div>
      <div className="im-layer ds-cap-layer" data-d="0.7">
        <Link className="im-chip ds-cap" href={demoHref(demo)} data-cursor="view" data-cursor-label="View">
          <i style={{ background: "#2ED8C3" }} />
          <span className="ds-cap-txt">
            <span className="ds-name">{demo.name}</span>
            <span className="ds-niche">{nicheLabel(demo)}</span>
          </span>
        </Link>
        {count > 1 && (
          <div className="ds-dots">
            {SLIDES.map((d, i) => (
              <button
                key={d.slug}
                type="button"
                className="ds-dot"
                aria-label={`Show ${d.name}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => show(i)}
              >
                <span />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
