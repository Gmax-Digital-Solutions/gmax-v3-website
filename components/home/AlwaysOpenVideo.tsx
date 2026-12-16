"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Background of the Home "Always open." scene. Loops while the section is on screen and pauses when it leaves.
 * Reduced motion or blocked autoplay: the poster stays.
 */
export function AlwaysOpenVideo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    // Watch the section: the video itself sits in a clipped window that is still opening.
    const section = v?.closest("section");
    if (!v || !section || prefersReducedMotion()) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <video
        ref={video}
        src="/videos/always-open.mp4"
        poster="/images/photos/always-open-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Soft Ink behind the words and the caption: the sleeve, keyboard and desk are almost white. */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(9,10,19,0) 20%, rgba(9,10,19,.55) 40%, rgba(9,10,19,.55) 60%, rgba(9,10,19,.5) 100%)" }}
      />
    </>
  );
}
