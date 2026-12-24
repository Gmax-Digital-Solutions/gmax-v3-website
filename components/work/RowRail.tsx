"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A /work row's sideways track. With `pager` (niche rows with more sites than fit), it adds a soft fade at the right
 * edge (gone at the end) and ‹ › buttons that page by the visible cards (shown on hover, fine pointers only).
 */
export function RowRail({ children, pager = false, label }: { children: ReactNode; pager?: boolean; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(!pager);

  useEffect(() => {
    const el = track.current;
    if (!el || !pager) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 2);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [pager]);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card.offsetWidth + gap;
    // Page by the cards that fit on screen (snap points then line the first one up with the gutter).
    const fit = Math.max(1, Math.floor((el.clientWidth - 2 * card.offsetLeft + gap) / step));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * fit * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="ws-rail" data-pager={pager ? "" : undefined} data-end={atEnd ? "" : undefined}>
      <div ref={track} className="ws-track">
        {children}
      </div>
      {pager && (
        <>
          <button type="button" className="ws-arw ws-arw-prev" aria-label={`Previous ${label} websites`} disabled={atStart} onClick={() => page(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" className="ws-arw ws-arw-next" aria-label={`More ${label} websites`} disabled={atEnd} onClick={() => page(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </>
      )}
    </div>
  );
}
