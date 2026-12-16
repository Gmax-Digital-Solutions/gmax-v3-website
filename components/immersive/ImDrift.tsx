"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { approach, scrollLoop } from "@/lib/scroll";
import { ImPh } from "./ImPh";

type Tile = { label: string; width: number; image?: { src: string; alt: string } };

/** Immersive "drift": two rows of tiles drift in opposite directions as the section scrolls past. */
export function ImDrift({ rows, style }: { rows: { k: number; tiles: Tile[] }[]; style?: React.CSSProperties }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const rs = Array.from(el.querySelectorAll<HTMLElement>("[data-k]")).map((r) => ({ r, k: Number(r.dataset.k) || 0 }));
    let t = 0, c = 0;
    const loop = scrollLoop(
      el,
      () => {
        const b = el.getBoundingClientRect();
        const vh = window.innerHeight;
        t = Math.min(1, Math.max(-1, (b.top + b.height / 2 - vh / 2) / vh));
      },
      () => {
        let moving;
        [c, moving] = approach(c, t, 0.09);
        for (const R of rs) R.r.style.transform = `translate3d(${(c * R.k).toFixed(1)}px,0,0)`;
        return moving;
      },
    );
    return loop.stop;
  }, []);

  return (
    <div ref={root} className="im-drift" data-reveal="" style={style}>
      {rows.map((row, i) => (
        <div key={i} className="im-row" data-k={row.k} style={{ marginLeft: -260 }}>
          {row.tiles.map((tile, j) => (
            <div key={j} className="im-tile" style={{ width: tile.width }}>
              {tile.image ? (
                <Image src={tile.image.src} alt={tile.image.alt} fill quality={90} sizes={`(max-width: 768px) 70vw, ${tile.width}px`} className="object-cover" />
              ) : (
                <ImPh label={tile.label} note="" />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
