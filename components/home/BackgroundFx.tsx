"use client";

import dynamic from "next/dynamic";

/** Set to true to bring back the hero's animated light ribbon. While false it never mounts or loads: the hero is plain Ink. */
export const HERO_RIBBON_ENABLED = false;

/** Animated section backgrounds, loaded on the client after hydration so they never block LCP. */
const HeroRibbon = dynamic(() => import("./HeroRibbon"), { ssr: false });
export function HeroRibbonBg() {
  return HERO_RIBBON_ENABLED ? <HeroRibbon /> : null;
}
export const EngineLinesBg = dynamic(() => import("./EngineLines"), { ssr: false });
