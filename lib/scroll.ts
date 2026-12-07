"use client";

/**
 * Runs `step` on animation frames, but only while `el` is on screen and only until it reports it has settled.
 * `step` returns true while something is still moving. Call `kick()` whenever inputs change (scroll, pointer).
 * Scroll and resize kick it automatically after calling `measure`.
 */
export function scrollLoop(el: Element, measure: () => void, step: () => boolean) {
  let raf = 0;
  let visible = false;
  const frame = () => {
    raf = visible && step() ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => {
    if (visible && !raf) raf = requestAnimationFrame(frame);
  };
  const onScroll = () => {
    measure();
    kick();
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) onScroll();
  });
  io.observe(el);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  measure();
  return {
    kick,
    stop() {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    },
  };
}

/** Lerp `cur` toward `tgt`. Returns the new value and whether it is still moving. */
export function approach(cur: number, tgt: number, k: number, eps = 0.0005): [number, boolean] {
  const n = cur + (tgt - cur) * k;
  return Math.abs(tgt - n) > eps ? [n, true] : [tgt, false];
}
