"use client";

import dynamic from "next/dynamic";

/** Animated section backgrounds, loaded on the client after hydration so they never block LCP. */
export const HeroRibbonBg = dynamic(() => import("./HeroRibbon"), { ssr: false });
export const EngineLinesBg = dynamic(() => import("./EngineLines"), { ssr: false });
