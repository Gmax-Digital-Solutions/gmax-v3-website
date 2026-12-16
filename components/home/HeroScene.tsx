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

/** Home hero visual: a waterfront home at blue hour. */
export function HeroScene() {
  const src = useSyncExternalStore(subscribe, videoSrc, () => null);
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
    <div ref={root} className="hs">
      <div className="hs-media">
        <Image
          src="/images/hero/hero-poster.jpg"
          alt="Waterfront home in Florida at blue hour, lit from inside, with a pool and a dock"
          fill
          priority
          quality={90}
          sizes="100vw"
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
      <div className="hs-shade" />
    </div>
  );
}
