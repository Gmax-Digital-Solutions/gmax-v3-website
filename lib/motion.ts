export const prefersReducedMotion = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(pointer: fine)").matches;

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
