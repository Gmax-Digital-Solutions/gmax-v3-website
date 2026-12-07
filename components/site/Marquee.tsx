"use client";

import { Fragment, useEffect, useRef } from "react";

/**
 * Outlined word marquee. Runs right-to-left while scrolling down, reverses when scrolling up. Paused off-screen.
 * `size="sm"` is the smaller variant used on Services (84px max, 36s loop).
 */
export function Marquee({ words, size = "lg" }: { words: string[]; size?: "lg" | "sm" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = window.scrollY;
    const onScroll = () => {
      const d = window.scrollY - last;
      if (d > 1) el.classList.remove("rev");
      else if (d < -1) el.classList.add("rev");
      last = window.scrollY;
    };
    const io = new IntersectionObserver(([e]) => el.classList.toggle("off", !e.isIntersecting));
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const set = (
    <span className="inline-flex">
      {words.map((w) => (
        <Fragment key={w}>
          <span className="disp mq-word">{w}</span>
          <span className="mq-dot" />
        </Fragment>
      ))}
    </span>
  );
  return (
    <div ref={ref} className={`mq border-y border-indigo-800 ${size === "sm" ? "mq-sm py-9" : "py-10"}`} aria-hidden="true">
      <div className="mq-track">
        {set}
        {set}
      </div>
    </div>
  );
}
