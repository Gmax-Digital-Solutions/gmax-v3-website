"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/lenis";
import { prefersReducedMotion } from "@/lib/motion";
import { armAudioUnlock } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scroll driven by the GSAP ticker, so ScrollTrigger stays in sync. Off for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    const disarm = armAudioUnlock();
    if (prefersReducedMotion()) return disarm;

    const lenis = new Lenis({ anchors: true, autoRaf: false });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      disarm();
      gsap.ticker.remove(raf);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
