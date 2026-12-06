"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

const DEFAULT_LABEL: Record<string, string> = { view: "View", drag: "Drag" };

/**
 * Lerped custom cursor (design/Main.dc.html .cursor).
 * Modes come from the nearest [data-cursor] (link | view | drag | type); links and buttons default to "link",
 * text fields to "type". Label text: [data-cursor-label] (e.g. Read, Open, Play), else View/Drag.
 * Fine pointers only, never with reduced motion. The rAF loop stops once the dot has settled.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !hasFinePointer()) return;

    let mx = -200, my = -200, cx = -200, cy = -200, raf = 0;
    const loop = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      el.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      raf = Math.abs(mx - cx) + Math.abs(my - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      mx = e.clientX;
      my = e.clientY;
      document.documentElement.classList.add("fx-cursor-on");
      el.classList.add("on");
      const t = (e.target as Element | null)?.closest?.("[data-cursor],a,button,[role=button],input,textarea,select,label");
      let mode = "";
      if (t) {
        mode = t.getAttribute("data-cursor") || (t.matches("input,textarea") ? "type" : "link");
      }
      if (el.getAttribute("data-mode") !== mode) {
        el.setAttribute("data-mode", mode);
        if (labelRef.current) labelRef.current.textContent = t?.getAttribute("data-cursor-label") || DEFAULT_LABEL[mode] || "";
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => el.classList.remove("on");

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("fx-cursor-on");
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className="cur-dot" />
      <span ref={labelRef} className="cur-label" />
    </div>
  );
}
