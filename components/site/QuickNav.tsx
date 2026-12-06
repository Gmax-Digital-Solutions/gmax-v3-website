"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { routes } from "@/lib/links";
import { Arrow } from "./Arrow";
import { MenuButton } from "./MenuButton";

/** Mini nav: shows after the first screen when scrolling up (or at the very end), with a reading-progress line. */
export function QuickNav() {
  const nav = useRef<HTMLElement>(null);
  const prog = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let last: number | null = null;
    let queued = false;
    const update = () => {
      queued = false;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      if (prog.current) prog.current.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
      const mn = nav.current;
      if (mn) {
        const dy = last == null ? 0 : y - last;
        if (y < vh * 0.85) mn.classList.remove("on");
        else if (dy < -4 || y > max - 40) mn.classList.add("on");
        else if (dy > 4) mn.classList.remove("on");
      }
      last = y;
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav ref={nav} className="gx-mn" aria-label="Quick navigation">
      <Link href={routes.home} className="flex items-center gap-[5px]" aria-label="GMAX home">
        <span className="font-display text-[18px] leading-none font-bold tracking-[-.03em]">GMAX</span>
        <span className="h-1.5 w-1.5 rounded-full bg-teal" />
      </Link>
      <div className="gx-mn-links">
        <Link href={routes.work}>Work</Link>
        <Link href={routes.caseStudies}>Case studies</Link>
        <Link href={routes.services}>Services</Link>
        <Link href={routes.about}>About</Link>
        <Link href={routes.contact}>Contact</Link>
      </div>
      <Link className="gx-mn-cta" href={routes.preview}>
        Free site preview <Arrow />
      </Link>
      <MenuButton variant="quick" />
      <span ref={prog} className="gx-mn-prog" aria-hidden="true" />
    </nav>
  );
}
