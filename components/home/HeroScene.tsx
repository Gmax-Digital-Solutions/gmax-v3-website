"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
const DESKTOP = "(min-width: 768px)";
const WIDE = "(min-width: 1200px)";

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };
const connection = () => (navigator as Navigator & { connection?: Connection }).connection;

const subscribe = (cb: () => void) => {
  const queries = [REDUCED, DESKTOP, WIDE].map((q) => window.matchMedia(q));
  const net = connection();
  queries.forEach((q) => q.addEventListener("change", cb));
  net?.addEventListener?.("change", cb);
  return () => {
    queries.forEach((q) => q.removeEventListener("change", cb));
    net?.removeEventListener?.("change", cb);
  };
};
const isReduced = () => window.matchMedia(REDUCED).matches;

/** The loop to play, or null for the poster only (phones, reduced motion, data saver, slow connections). */
const videoSrc = () => {
  const net = connection();
  const slow = net?.saveData || ["slow-2g", "2g", "3g"].includes(net?.effectiveType ?? "");
  if (slow || isReduced() || !window.matchMedia(DESKTOP).matches) return null;
  return window.matchMedia(WIDE).matches ? "/videos/hero-loop-2560.mp4" : "/videos/hero-loop-1280.mp4";
};

/**
 * The hero loop: a waterfront home at blue hour. Slide 1 of the Home hero window when there is no seasonal edition.
 * The video plays only when `video` is set (the default edition is showing) and the window is on screen.
 */
export function HeroScene({ video: wanted = true }: { video?: boolean }) {
  const loop = useSyncExternalStore(subscribe, videoSrc, () => null);
  const src = wanted ? loop : null;
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Play only while on screen.
  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); // blocked autoplay: the poster stays
      else v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <div ref={root} className="hs-media">
      <Image
        src="/images/hero/hero-poster.jpg"
        alt="Waterfront home in Florida at blue hour, lit from inside, with a pool and a dock"
        fill
        quality={90}
        sizes="(max-width: 1440px) 100vw, 1440px"
        className="object-cover"
      />
      {src ? (
        <video
          key={src}
          ref={video}
          src={src}
          poster="/images/hero/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : null}
    </div>
  );
}
