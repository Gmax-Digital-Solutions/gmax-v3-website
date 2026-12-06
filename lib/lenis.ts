import type Lenis from "lenis";

/** The page's Lenis instance (null with reduced motion or before mount). Used to pause scrolling under overlays. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;
